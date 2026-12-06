import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import {
  ESertifikatPublicRecord,
  ESertifikatRecord,
  INITIAL_ESERTIFIKAT_RECORDS,
} from './esertifikat-data';
import { CbtOsnConnectionConfig, ParseDefaults, toPublicRecord } from './esertifikat-logic';

export interface VerifiedCertificate extends ESertifikatRecord {
  verificationCode: string;
}

export interface SyncResponsePayload {
  ok: boolean;
  syncedCount?: number;
  totalCount?: number;
  cbtOsnCount?: number;
  lastSyncedAt?: string;
  records?: ESertifikatPublicRecord[];
  message?: string;
}

export interface RemoteFetchPayload {
  ok: boolean;
  count?: number;
  participants?: ESertifikatRecord[];
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ESertifikatStore {
  private readonly platformId = inject(PLATFORM_ID);

  readonly records = signal<ESertifikatPublicRecord[]>(
    INITIAL_ESERTIFIKAT_RECORDS.map(toPublicRecord),
  );
  readonly lastSyncedAt = signal<string | null>(null);
  readonly lastSyncSource = signal<string | null>(null);
  readonly cbtOsnCount = signal<number>(
    INITIAL_ESERTIFIKAT_RECORDS.filter((r) => r.source === 'cbt-osn').length,
  );
  readonly loading = signal<boolean>(false);
  readonly cbtConfig = signal<CbtOsnConnectionConfig>({
    appUrl: '',
    webhookUrl: '/api/cbt-osn/sync',
    exportUrl: '/api/cbt-osn/export',
    tokenConfigured: false,
    remoteExportConfigured: false,
  });

  constructor() {
    afterNextRender(() => {
      void this.refreshParticipants();
      void this.refreshConnectionConfig();
    });
  }

  async refreshConnectionConfig(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      const res = await fetch('/api/cbt-osn/config');
      if (!res.ok) {
        return;
      }
      const data = (await res.json()) as Partial<CbtOsnConnectionConfig> & { ok?: boolean };
      if (data.ok) {
        this.cbtConfig.set({
          appUrl: data.appUrl ?? '',
          webhookUrl: data.webhookUrl ?? '/api/cbt-osn/sync',
          exportUrl: data.exportUrl ?? '/api/cbt-osn/export',
          tokenConfigured: Boolean(data.tokenConfigured),
          remoteExportConfigured: Boolean(data.remoteExportConfigured),
        });
      }
    } catch {
      // Retain defaults if offline
    }
  }

  async refreshParticipants(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.loading.set(true);
    try {
      const res = await fetch('/api/esertifikat/participants');
      if (!res.ok) {
        return;
      }
      const data = (await res.json()) as {
        records?: ESertifikatPublicRecord[];
        lastSyncedAt?: string | null;
        lastSyncSource?: string | null;
        cbtOsnCount?: number;
      };
      if (Array.isArray(data.records)) {
        this.records.set(data.records);
      }
      this.lastSyncedAt.set(data.lastSyncedAt ?? null);
      this.lastSyncSource.set(data.lastSyncSource ?? null);
      if (typeof data.cbtOsnCount === 'number') {
        this.cbtOsnCount.set(data.cbtOsnCount);
      }
    } catch {
      // Retain seeded records if offline
    } finally {
      this.loading.set(false);
    }
  }

  async validateCertificate(
    id: string,
    validationInput: string,
  ): Promise<{ valid: boolean; certificate?: VerifiedCertificate; message?: string }> {
    const res = await fetch('/api/esertifikat/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, validationInput }),
    });
    const data = (await res.json()) as {
      valid?: boolean;
      certificate?: VerifiedCertificate;
      message?: string;
    };
    if (!res.ok || !data.valid || !data.certificate) {
      return {
        valid: false,
        message: data.message ?? 'Email atau NISN tidak sesuai dengan data peserta.',
      };
    }
    return {
      valid: true,
      certificate: data.certificate,
    };
  }

  async syncParticipants(
    input: { rawInput?: string; participants?: ESertifikatRecord[]; sourceApp?: string },
    defaults?: ParseDefaults,
  ): Promise<SyncResponsePayload> {
    const res = await fetch('/api/esertifikat/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawInput: input.rawInput,
        participants: input.participants,
        sourceApp: input.sourceApp ?? 'DASHBOARD LOGIN CBT OSN',
        defaults,
      }),
    });
    const data = (await res.json()) as SyncResponsePayload;
    if (res.ok && data.ok && Array.isArray(data.records)) {
      this.records.set(data.records);
      this.lastSyncedAt.set(data.lastSyncedAt ?? new Date().toISOString());
      this.lastSyncSource.set(input.sourceApp ?? 'DASHBOARD LOGIN CBT OSN');
      if (typeof data.cbtOsnCount === 'number') {
        this.cbtOsnCount.set(data.cbtOsnCount);
      }
    }
    return data;
  }

  async fetchRemoteParticipants(
    url: string,
    authToken: string,
    defaults?: ParseDefaults,
    useServerExportUrl = false,
  ): Promise<RemoteFetchPayload> {
    const res = await fetch('/api/esertifikat/fetch-remote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, authToken, defaults, useServerExportUrl }),
    });
    return (await res.json()) as RemoteFetchPayload;
  }
}
