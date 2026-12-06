import {
  ESertifikatJenjang,
  ESertifikatJenisEvent,
  ESertifikatPublicRecord,
  ESertifikatRecord,
  ESertifikatSebagai,
  JENIS_EVENT_OPTIONS,
  JENJANG_OPTIONS,
  SEBAGAI_OPTIONS,
} from './esertifikat-data';

export type SortColumn =
  | 'index'
  | 'noDokumen'
  | 'jenjang'
  | 'namaDokumen'
  | 'namaLengkap'
  | 'nisn'
  | 'email';

export type SortDirection = 'asc' | 'desc';

export interface ESertifikatFilter {
  jenjang: string;
  jenisEvent: string;
  sebagai: string;
  namaDokumen: string;
  query: string;
}

export interface SortState {
  column: SortColumn;
  direction: SortDirection;
}

export function maskNisn(raw: string): string {
  const clean = raw.trim();
  if (!clean) {
    return '-';
  }
  if (clean.length <= 4) {
    return `${clean.slice(0, 1)}***`;
  }
  const head = clean.slice(0, 2);
  const tail = clean.slice(-2);
  const hiddenLen = Math.max(4, clean.length - 4);
  return `${head}${'*'.repeat(hiddenLen)}${tail}`;
}

export function maskEmail(raw: string): string {
  const clean = raw.trim();
  const atIndex = clean.indexOf('@');
  if (atIndex <= 0) {
    return clean ? `${clean.slice(0, 2)}*****` : '-';
  }
  const local = clean.slice(0, atIndex);
  const domain = clean.slice(atIndex + 1);
  const dotIndex = domain.lastIndexOf('.');
  const domainName = dotIndex > 0 ? domain.slice(0, dotIndex) : domain;
  const domainTld = dotIndex > 0 ? domain.slice(dotIndex) : '';

  const localVisible = local.slice(0, Math.min(2, local.length));
  const localMasked = `${localVisible}${'*'.repeat(Math.max(4, local.length - localVisible.length))}`;
  const domVisible = domainName.slice(0, Math.min(1, domainName.length));
  const domMasked = `${domVisible}${'*'.repeat(Math.max(3, domainName.length - domVisible.length))}${domainTld}`;

  return `${localMasked}@${domMasked}`;
}

export function toPublicRecord(rec: ESertifikatRecord): ESertifikatPublicRecord {
  return {
    id: rec.id,
    noDokumen: rec.noDokumen,
    jenjang: rec.jenjang,
    jenisEvent: rec.jenisEvent,
    sebagai: rec.sebagai,
    namaDokumen: rec.namaDokumen,
    namaLengkap: rec.namaLengkap,
    instansi: rec.instansi,
    bidang: rec.bidang,
    maskedNisn: maskNisn(rec.nisn),
    maskedEmail: maskEmail(rec.email),
    tanggalTerbit: rec.tanggalTerbit,
    source: rec.source,
  };
}

export function verifyCertificateInput(record: ESertifikatRecord, rawInput: string): boolean {
  const clean = rawInput.trim();
  if (!clean) {
    return false;
  }
  const normalizedInput = clean.toLowerCase();
  const matchesNisn = record.nisn.trim().toLowerCase() === normalizedInput;
  const matchesEmail = record.email.trim().toLowerCase() === normalizedInput;
  return matchesNisn || matchesEmail;
}

export function filterAndSortPublicRecords(
  records: ESertifikatPublicRecord[],
  filter: ESertifikatFilter,
  sort: SortState,
): ESertifikatPublicRecord[] {
  const q = filter.query.trim().toLowerCase();

  const filtered = records.filter((rec) => {
    if (filter.jenjang && rec.jenjang !== filter.jenjang) {
      return false;
    }
    if (filter.jenisEvent && rec.jenisEvent !== filter.jenisEvent) {
      return false;
    }
    if (filter.sebagai && rec.sebagai !== filter.sebagai) {
      return false;
    }
    if (filter.namaDokumen && rec.namaDokumen !== filter.namaDokumen) {
      return false;
    }
    if (q) {
      const hay = [
        rec.namaLengkap,
        rec.instansi,
        rec.noDokumen,
        rec.namaDokumen,
        rec.jenjang,
        rec.jenisEvent,
        rec.bidang ?? '',
        rec.maskedNisn,
        rec.maskedEmail,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  });

  if (sort.column === 'index') {
    return sort.direction === 'desc' ? [...filtered].reverse() : filtered;
  }

  return [...filtered].sort((a, b) => {
    let valA = '';
    let valB = '';
    switch (sort.column) {
      case 'noDokumen':
        valA = a.noDokumen;
        valB = b.noDokumen;
        break;
      case 'jenjang':
        valA = a.jenjang;
        valB = b.jenjang;
        break;
      case 'namaDokumen':
        valA = a.namaDokumen;
        valB = b.namaDokumen;
        break;
      case 'namaLengkap':
        valA = a.namaLengkap;
        valB = b.namaLengkap;
        break;
      case 'nisn':
        valA = a.maskedNisn;
        valB = b.maskedNisn;
        break;
      case 'email':
        valA = a.maskedEmail;
        valB = b.maskedEmail;
        break;
    }
    const cmp = valA.localeCompare(valB, 'id', { sensitivity: 'base' });
    return sort.direction === 'asc' ? cmp : -cmp;
  });
}

export function paginateList<T>(
  items: T[],
  page: number,
  pageSize: number,
): { items: T[]; totalPages: number; currentPage: number; startIdx: number; endIdx: number } {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (currentPage - 1) * safeSize;
  const endIdx = Math.min(items.length, startIdx + safeSize);
  return {
    items: items.slice(startIdx, endIdx),
    totalPages,
    currentPage,
    startIdx: items.length === 0 ? 0 : startIdx + 1,
    endIdx,
  };
}

function normalizeJenjang(raw: string | undefined): ESertifikatJenjang {
  const upper = (raw ?? '').trim().toUpperCase();
  if (JENJANG_OPTIONS.includes(upper as ESertifikatJenjang)) {
    return upper as ESertifikatJenjang;
  }
  if (upper.includes('SD')) return 'SD';
  if (upper.includes('SMP')) return 'SMP';
  if (upper.includes('SMK')) return 'SMK';
  if (upper.includes('DIKSUS') || upper.includes('SLB')) return 'DIKSUS';
  return 'SMA';
}

function normalizeJenisEvent(raw: string | undefined): ESertifikatJenisEvent {
  const upper = (raw ?? '').trim().toUpperCase();
  for (const opt of JENIS_EVENT_OPTIONS) {
    if (upper.includes(opt)) {
      return opt;
    }
  }
  return 'OSN';
}

function normalizeSebagai(raw: string | undefined): ESertifikatSebagai {
  const lower = (raw ?? '').trim().toLowerCase();
  if (!lower) return 'Peserta';
  for (const opt of SEBAGAI_OPTIONS) {
    if (lower === opt.toLowerCase()) {
      return opt;
    }
  }
  if (lower.includes('emas') || lower.includes('juara 1')) return 'Medali Emas';
  if (lower.includes('perak') || lower.includes('juara 2')) return 'Medali Perak';
  if (lower.includes('perunggu') || lower.includes('juara 3')) return 'Medali Perunggu';
  if (lower.includes('menang') || lower.includes('juara')) return 'Pemenang';
  if (lower.includes('finalis')) return 'Finalis';
  if (lower.includes('pembina') || lower.includes('pelatih') || lower.includes('pendamping')) {
    return 'Pelatih/Pembimbing/Pendamping';
  }
  if (lower.includes('juri') || lower.includes('wasit')) return 'Juri/Wasit';
  return 'Peserta';
}

function splitDelimitedLine(line: string, delimiter: string): string[] {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function pickField(obj: Record<string, unknown>, keys: string[]): string {
  const entries = Object.entries(obj);
  for (const key of keys) {
    const found = entries.find(([k]) => k.trim().toLowerCase().replace(/[^a-z0-9]/g, '') === key);
    if (found && found[1] !== undefined && found[1] !== null) {
      const val = String(found[1]).trim();
      if (val) return val;
    }
  }
  return '';
}

export interface ParseDefaults {
  namaDokumen?: string;
  noDokumen?: string;
  tanggalTerbit?: string;
}

export function normalizeExternalParticipant(
  rawObj: Record<string, unknown>,
  index: number,
  defaults: ParseDefaults = {},
): ESertifikatRecord | null {
  const namaLengkap = pickField(rawObj, [
    'namalengkap',
    'nama',
    'namapeserta',
    'fullname',
    'name',
  ]).toUpperCase();

  if (!namaLengkap) {
    return null;
  }

  const nisn =
    pickField(rawObj, ['nisn', 'nis', 'nopeserta', 'username', 'kodepeserta', 'nim', 'nip', 'id']) ||
    `OSN2026${String(index + 1).padStart(3, '0')}`;

  const rawEmail = pickField(rawObj, ['email', 'alamatsurel', 'surel', 'mail']);
  const email =
    rawEmail ||
    `${namaLengkap.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '')}@cbt-osn.puspresnas.id`;

  const jenjang = normalizeJenjang(pickField(rawObj, ['jenjang', 'tingkat', 'level']));
  const bidang = pickField(rawObj, ['bidang', 'matalomba', 'mapel', 'cabang', 'subject']) || 'Sains OSN';
  const jenisEvent = normalizeJenisEvent(
    pickField(rawObj, ['jenisevent', 'event', 'ajang', 'kompetisi']) || 'OSN',
  );
  const sebagai = normalizeSebagai(
    pickField(rawObj, ['sebagai', 'peran', 'role', 'peringkat', 'statuskelulusan', 'predikat']),
  );

  const namaDokumen = (
    pickField(rawObj, ['namadokumen', 'dokumen', 'sertifikat', 'judulsertifikat']) ||
    defaults.namaDokumen?.trim() ||
    `${jenisEvent} CBT ${jenjang} 2026`
  ).toUpperCase();

  const noDokumen =
    pickField(rawObj, ['nodokumen', 'nosertifikat', 'nomorsurat', 'nomor']) ||
    defaults.noDokumen?.trim() ||
    '2415/J7/OSN/2026';

  const instansi = (
    pickField(rawObj, ['instansi', 'sekolah', 'asalsekolah', 'school', 'lembaga']) ||
    'SATUAN PENDIDIKAN PESERTA CBT OSN'
  ).toUpperCase();

  const tanggalTerbit =
    pickField(rawObj, ['tanggalterbit', 'tanggal', 'date']) ||
    defaults.tanggalTerbit?.trim() ||
    '18 Mei 2026';

  const stableKey = `${nisn}-${namaLengkap}-${namaDokumen}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);

  return {
    id: `cbt-${stableKey}`,
    noDokumen,
    jenjang,
    jenisEvent,
    sebagai,
    namaDokumen,
    namaLengkap,
    instansi,
    bidang,
    nisn,
    email,
    tanggalTerbit,
    source: 'cbt-osn',
  };
}

export function parseCbtOsnParticipants(
  rawInput: unknown,
  defaults: ParseDefaults = {},
): ESertifikatRecord[] {
  let rows: Record<string, unknown>[] = [];

  if (Array.isArray(rawInput)) {
    rows = rawInput.filter((item): item is Record<string, unknown> => !!item && typeof item === 'object');
  } else if (rawInput && typeof rawInput === 'object') {
    const obj = rawInput as Record<string, unknown>;
    const nested = obj['participants'] ?? obj['peserta'] ?? obj['data'] ?? obj['users'] ?? obj['rows'];
    if (Array.isArray(nested)) {
      rows = nested.filter((item): item is Record<string, unknown> => !!item && typeof item === 'object');
    }
  } else if (typeof rawInput === 'string') {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return [];
    }

    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        return parseCbtOsnParticipants(parsed, defaults);
      } catch {
        return [];
      }
    }

    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    if (lines.length < 2) {
      return [];
    }

    const headerLine = lines[0];
    const delimiter = headerLine.includes('\t') ? '\t' : headerLine.includes(';') ? ';' : ',';
    const headers = splitDelimitedLine(headerLine, delimiter);

    for (let i = 1; i < lines.length; i++) {
      const values = splitDelimitedLine(lines[i], delimiter);
      const recordObj: Record<string, unknown> = {};
      headers.forEach((h, idx) => {
        if (h) {
          recordObj[h] = values[idx] ?? '';
        }
      });
      rows.push(recordObj);
    }
  }

  const normalized: ESertifikatRecord[] = [];
  rows.forEach((row, idx) => {
    const rec = normalizeExternalParticipant(row, idx, defaults);
    if (rec) {
      normalized.push(rec);
    }
  });
  return normalized;
}

export function mergeSyncedParticipants(
  existing: ESertifikatRecord[],
  incoming: ESertifikatRecord[],
): ESertifikatRecord[] {
  const byKey = new Map<string, ESertifikatRecord>();

  for (const rec of existing) {
    const key = `${rec.nisn.trim().toLowerCase()}::${rec.namaDokumen.trim().toLowerCase()}`;
    byKey.set(key, rec);
  }

  const incomingNewOrUpdated: ESertifikatRecord[] = [];
  for (const rec of incoming) {
    const key = `${rec.nisn.trim().toLowerCase()}::${rec.namaDokumen.trim().toLowerCase()}`;
    byKey.set(key, rec);
    incomingNewOrUpdated.push(rec);
  }

  // Place newly synced records first so they appear immediately at the top of the portal table
  const seenKeys = new Set(
    incomingNewOrUpdated.map(
      (r) => `${r.nisn.trim().toLowerCase()}::${r.namaDokumen.trim().toLowerCase()}`,
    ),
  );
  const remaining = existing.filter(
    (r) => !seenKeys.has(`${r.nisn.trim().toLowerCase()}::${r.namaDokumen.trim().toLowerCase()}`),
  );

  return [...incomingNewOrUpdated, ...remaining];
}

export function getUniqueDocumentNames(records: ESertifikatPublicRecord[]): string[] {
  const set = new Set<string>();
  for (const r of records) {
    if (r.namaDokumen) {
      set.add(r.namaDokumen);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'id'));
}

export interface CbtOsnConnectionConfig {
  appUrl: string;
  webhookUrl: string;
  exportUrl: string;
  tokenConfigured: boolean;
  remoteExportConfigured: boolean;
}

export function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function formatCbtOsnCsvExport(records: ESertifikatRecord[]): string {
  const headers = [
    'id',
    'no_dokumen',
    'jenjang',
    'jenis_event',
    'sebagai',
    'nama_dokumen',
    'nama_lengkap',
    'instansi',
    'bidang',
    'nisn',
    'email',
    'tanggal_terbit',
    'source',
  ];
  const rows = records.map((r) =>
    [
      r.id,
      r.noDokumen,
      r.jenjang,
      r.jenisEvent,
      r.sebagai,
      r.namaDokumen,
      r.namaLengkap,
      r.instansi,
      r.bidang ?? '',
      r.nisn,
      r.email,
      r.tanggalTerbit,
      r.source,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [headers.join(','), ...rows].join('\n');
}

export function buildCbtOsnConnectionConfig(
  env: {
    puspresnasAppUrl?: string;
    appUrl?: string;
    webhookUrl?: string;
    exportUrl?: string;
    syncToken?: string;
  },
  fallbackOrigin: string,
): CbtOsnConnectionConfig {
  const trimSlash = (url: string) => url.trim().replace(/\/+$/, '');
  const baseUrl =
    trimSlash(env.puspresnasAppUrl ?? '') ||
    trimSlash(env.appUrl ?? '') ||
    trimSlash(fallbackOrigin);

  const envWebhook = trimSlash(env.webhookUrl ?? '');
  const envExport = trimSlash(env.exportUrl ?? '');

  const webhookUrl = envWebhook || (baseUrl ? `${baseUrl}/api/cbt-osn/sync` : '/api/cbt-osn/sync');
  const defaultExport = baseUrl ? `${baseUrl}/api/cbt-osn/export` : '/api/cbt-osn/export';
  const exportUrl = envExport || defaultExport;

  const isRemoteExport =
    Boolean(envExport) &&
    /^https:\/\//i.test(envExport) &&
    !envExport.endsWith('/api/cbt-osn/export');

  return {
    appUrl: baseUrl,
    webhookUrl,
    exportUrl,
    tokenConfigured: Boolean((env.syncToken ?? '').trim()),
    remoteExportConfigured: isRemoteExport,
  };
}

