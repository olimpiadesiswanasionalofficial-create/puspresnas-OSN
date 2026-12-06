import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express, { Request } from 'express';
import { createHash, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ESertifikatRecord, INITIAL_ESERTIFIKAT_RECORDS } from './app/data/esertifikat-data';
import {
  buildCbtOsnConnectionConfig,
  formatCbtOsnCsvExport,
  mergeSyncedParticipants,
  parseCbtOsnParticipants,
  toPublicRecord,
  verifyCertificateInput,
} from './app/data/esertifikat-logic';

const browserDistFolder = join(import.meta.dirname, '../browser');
const storeFilePath = join(tmpdir(), 'puspresnas-esertifikat-store.json');

interface StoreState {
  records: ESertifikatRecord[];
  lastSyncedAt: string | null;
  lastSyncSource: string | null;
}

function loadStore(): StoreState {
  try {
    if (existsSync(storeFilePath)) {
      const raw = readFileSync(storeFilePath, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      if (Array.isArray(parsed.records) && parsed.records.length > 0) {
        return {
          records: parsed.records,
          lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
          lastSyncSource: typeof parsed.lastSyncSource === 'string' ? parsed.lastSyncSource : null,
        };
      }
    }
  } catch {
    // Fall back to deterministic initial seed data if temp store is unreadable
  }
  return {
    records: [...INITIAL_ESERTIFIKAT_RECORDS],
    lastSyncedAt: null,
    lastSyncSource: null,
  };
}

function saveStore(state: StoreState): void {
  try {
    writeFileSync(storeFilePath, JSON.stringify(state), 'utf-8');
  } catch {
    // Non-fatal in read-only environments; in-memory state remains current
  }
}

function isSafePublicHttpsUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      /^\[?(fc|fd|fe80:|::ffff:)/i.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getConfiguredSyncToken(): string {
  return (process.env['PUSPRESNAS_SYNC_TOKEN'] ?? '').trim();
}

function verifySyncToken(req: Request): { ok: true } | { ok: false; status: number; message: string } {
  const expected = getConfiguredSyncToken();
  if (!expected) {
    return {
      ok: false,
      status: 503,
      message: 'PUSPRESNAS_SYNC_TOKEN belum disetel pada server Secrets.',
    };
  }

  const authHeader = req.header('authorization') ?? '';
  const bearerMatch = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const provided = (bearerMatch ? bearerMatch[1] : req.header('x-sync-token') ?? '').trim();

  if (!provided) {
    return {
      ok: false,
      status: 401,
      message: 'Header Authorization: Bearer <PUSPRESNAS_SYNC_TOKEN> wajib disertakan.',
    };
  }

  const digestExpected = createHash('sha256').update(expected, 'utf8').digest();
  const digestProvided = createHash('sha256').update(provided, 'utf8').digest();
  if (!timingSafeEqual(digestExpected, digestProvided)) {
    return {
      ok: false,
      status: 401,
      message: 'PUSPRESNAS_SYNC_TOKEN tidak valid.',
    };
  }

  return { ok: true };
}

function resolveRequestOrigin(req: Request): string {
  const rawProto = (req.header('x-forwarded-proto') ?? req.protocol ?? 'https').split(',')[0].trim();
  const proto = rawProto === 'http' ? 'http' : 'https';
  const rawHost = (req.header('x-forwarded-host') ?? req.header('host') ?? '').split(',')[0].trim();
  const safeHost = /^[a-z0-9.-]+(:\d+)?$/i.test(rawHost) ? rawHost : '';
  return safeHost ? `${proto}://${safeHost}` : '';
}

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(express.json({ limit: '1mb' }));

let storeState: StoreState = loadStore();

app.get('/api/esertifikat/participants', (_req, res) => {
  const cbtOsnCount = storeState.records.filter((r) => r.source === 'cbt-osn').length;
  res.json({
    records: storeState.records.map(toPublicRecord),
    lastSyncedAt: storeState.lastSyncedAt,
    lastSyncSource: storeState.lastSyncSource,
    cbtOsnCount,
  });
});

app.post('/api/esertifikat/validate', (req, res) => {
  const body = (req.body ?? {}) as { id?: unknown; validationInput?: unknown };
  const id = typeof body.id === 'string' ? body.id.trim() : '';
  const validationInput = typeof body.validationInput === 'string' ? body.validationInput.trim() : '';

  if (!id || !validationInput) {
    res.status(400).json({
      valid: false,
      message: 'Harap masukkan Email atau NISN/NIM/NIP Anda untuk validasi.',
    });
    return;
  }

  const found = storeState.records.find((r) => r.id === id);
  if (!found) {
    res.status(404).json({
      valid: false,
      message: 'Data sertifikat peserta tidak ditemukan.',
    });
    return;
  }

  if (!verifyCertificateInput(found, validationInput)) {
    res.status(403).json({
      valid: false,
      message: 'Email atau NISN tidak sesuai dengan data peserta yang terdaftar.',
    });
    return;
  }

  res.json({
    valid: true,
    certificate: {
      ...found,
      verificationCode: `ECERT-${found.jenjang}-${found.jenisEvent}-${found.nisn.slice(-4)}`,
    },
  });
});

app.post('/api/esertifikat/sync', (req, res) => {
  const body = (req.body ?? {}) as {
    rawInput?: unknown;
    participants?: unknown;
    defaults?: { namaDokumen?: string; noDokumen?: string; tanggalTerbit?: string };
    sourceApp?: unknown;
  };

  const sourceInput = body.participants ?? body.rawInput;
  const parsed = parseCbtOsnParticipants(sourceInput, body.defaults).slice(0, 500);

  if (parsed.length === 0) {
    res.status(400).json({
      ok: false,
      message:
        'Tidak ada data peserta yang valid ditemukan. Pastikan format JSON atau CSV memuat minimal kolom nama peserta.',
    });
    return;
  }

  storeState = {
    records: mergeSyncedParticipants(storeState.records, parsed),
    lastSyncedAt: new Date().toISOString(),
    lastSyncSource:
      typeof body.sourceApp === 'string' && body.sourceApp.trim()
        ? body.sourceApp.trim().slice(0, 100)
        : 'DASHBOARD LOGIN CBT OSN',
  };
  saveStore(storeState);

  const cbtOsnCount = storeState.records.filter((r) => r.source === 'cbt-osn').length;
  res.json({
    ok: true,
    syncedCount: parsed.length,
    totalCount: storeState.records.length,
    cbtOsnCount,
    lastSyncedAt: storeState.lastSyncedAt,
    records: storeState.records.map(toPublicRecord),
  });
});

app.get('/api/cbt-osn/config', (req, res) => {
  const cfg = buildCbtOsnConnectionConfig(
    {
      puspresnasAppUrl: process.env['PUSPRESNAS_APP_URL'],
      appUrl: process.env['APP_URL'],
      webhookUrl: process.env['PUSPRESNAS_WEBHOOK_URL'],
      exportUrl: process.env['PUSPRESNAS_EXPORT_URL'],
      syncToken: process.env['PUSPRESNAS_SYNC_TOKEN'],
    },
    resolveRequestOrigin(req),
  );
  res.json({
    ok: true,
    ...cfg,
  });
});

app.post('/api/esertifikat/fetch-remote', async (req, res) => {
  const body = (req.body ?? {}) as {
    url?: unknown;
    authToken?: unknown;
    useServerExportUrl?: unknown;
    defaults?: { namaDokumen?: string; noDokumen?: string };
  };

  const rawUrl =
    body.useServerExportUrl === true
      ? (process.env['PUSPRESNAS_EXPORT_URL'] ?? '')
      : typeof body.url === 'string'
        ? body.url
        : '';

  const safeUrl = isSafePublicHttpsUrl(rawUrl);
  if (!safeUrl) {
    res.status(400).json({
      ok: false,
      message: 'Masukkan URL HTTPS publik yang valid dari endpoint peserta DASHBOARD LOGIN CBT OSN.',
    });
    return;
  }

  try {
    const headers: Record<string, string> = {
      Accept: 'application/json, text/csv, text/plain',
    };
    const token =
      typeof body.authToken === 'string' && body.authToken.trim()
        ? body.authToken.trim()
        : getConfiguredSyncToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      headers['X-Sync-Token'] = token;
    }

    const remoteRes = await fetch(safeUrl.toString(), {
      method: 'GET',
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });

    if (!remoteRes.ok) {
      res.status(502).json({
        ok: false,
        message: `Endpoint CBT OSN merespons status ${remoteRes.status}. Periksa URL atau PUSPRESNAS_SYNC_TOKEN.`,
      });
      return;
    }

    const text = await remoteRes.text();
    if (text.length > 1_000_000) {
      res.status(413).json({
        ok: false,
        message: 'Ukuran respons data peserta melebihi batas 1 MB.',
      });
      return;
    }

    const parsed = parseCbtOsnParticipants(text, body.defaults).slice(0, 500);
    if (parsed.length === 0) {
      res.status(422).json({
        ok: false,
        message:
          'Endpoint berhasil diakses, namun tidak ditemukan array JSON atau CSV peserta dengan kolom nama.',
      });
      return;
    }

    res.json({
      ok: true,
      count: parsed.length,
      participants: parsed,
    });
  } catch {
    res.status(502).json({
      ok: false,
      message:
        'Gagal menghubungi endpoint DASHBOARD LOGIN CBT OSN. Pastikan aplikasi target online dan dapat diakses secara publik.',
    });
  }
});

app.get('/api/cbt-osn/export', (req, res) => {
  const auth = verifySyncToken(req);
  if (!auth.ok) {
    res.status(auth.status).json({
      ok: false,
      message: auth.message,
    });
    return;
  }

  const sourceParam = typeof req.query['source'] === 'string' ? req.query['source'].trim() : '';
  const jenjangParam = typeof req.query['jenjang'] === 'string' ? req.query['jenjang'].trim().toUpperCase() : '';
  const formatParam = typeof req.query['format'] === 'string' ? req.query['format'].trim().toLowerCase() : 'json';

  let list = storeState.records;
  if (sourceParam === 'cbt-osn') {
    list = list.filter((r) => r.source === 'cbt-osn');
  }
  if (jenjangParam) {
    list = list.filter((r) => r.jenjang === jenjangParam);
  }

  if (formatParam === 'csv') {
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="puspresnas-esertifikat-export.csv"');
    res.send(formatCbtOsnCsvExport(list));
    return;
  }

  res.json({
    ok: true,
    count: list.length,
    exportedAt: new Date().toISOString(),
    participants: list,
  });
});

app.post('/api/cbt-osn/sync', (req, res) => {
  const auth = verifySyncToken(req);
  if (!auth.ok) {
    res.status(auth.status).json({
      ok: false,
      message: auth.message,
    });
    return;
  }

  const parsed = parseCbtOsnParticipants(req.body).slice(0, 500);
  if (parsed.length === 0) {
    res.status(400).json({
      ok: false,
      message: 'Payload harus berisi array JSON atau properti participants/peserta/data dengan kolom nama.',
    });
    return;
  }

  storeState = {
    records: mergeSyncedParticipants(storeState.records, parsed),
    lastSyncedAt: new Date().toISOString(),
    lastSyncSource: 'Webhook DASHBOARD LOGIN CBT OSN',
  };
  saveStore(storeState);

  res.json({
    ok: true,
    syncedCount: parsed.length,
    totalCount: storeState.records.length,
    lastSyncedAt: storeState.lastSyncedAt,
  });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
