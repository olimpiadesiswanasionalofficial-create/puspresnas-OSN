import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import {
  ESertifikatPublicRecord,
  ESertifikatRecord,
  SAMPLE_CBT_OSN_CSV,
} from '../data/esertifikat-data';
import { parseCbtOsnParticipants } from '../data/esertifikat-logic';
import { ESertifikatStore, VerifiedCertificate } from '../data/esertifikat-store';

export type ESertifikatModalMode =
  | { kind: 'validate'; record: ESertifikatPublicRecord }
  | { kind: 'sync-cbt' }
  | null;

@Component({
  selector: 'app-esertifikat-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  host: {
    '(document:keydown.escape)': 'onClose()',
  },
  template: `
    @if (mode(); as modalState) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button
          type="button"
          tabindex="-1"
          aria-label="Tutup jendela e-Sertifikat"
          (click)="onClose()"
          class="fixed inset-0 bg-slate-900/55 backdrop-blur-[2px] cursor-default border-0 p-0"
        ></button>

        <dialog
          open
          aria-modal="true"
          class="relative z-10 w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col m-0 p-0 text-slate-800"
        >
          <!-- Modal Header -->
          <div class="puspres-header-gradient px-6 py-4 flex items-center justify-between gap-4 text-white shrink-0">
            <div class="text-sm font-bold tracking-wide uppercase flex items-center gap-2">
              @if (modalState.kind === 'validate') {
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">verified</mat-icon>
                <span>Validasi & Unduh E-Sertifikat</span>
              } @else {
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">sync</mat-icon>
                <span>Sinkronisasi Peserta DASHBOARD LOGIN CBT OSN</span>
              }
            </div>
            <button
              type="button"
              (click)="onClose()"
              aria-label="Tutup jendela"
              class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">close</mat-icon>
            </button>
          </div>

          <!-- Modal Body -->
          <div class="p-6 overflow-y-auto space-y-5">
            @if (modalState.kind === 'validate') {
              @if (verifiedCert(); as cert) {
                <!-- Verified E-Sertifikat Preview Card -->
                <div class="rounded-xl border-2 border-[#1086c8] bg-gradient-to-br from-white via-sky-50/40 to-amber-50/50 p-6 text-center space-y-4">
                  <div class="flex items-center justify-center gap-3">
                    <img
                      src="/src/assets/logos/tut-wuri-handayani.svg"
                      alt="Tut Wuri Handayani"
                      referrerpolicy="no-referrer"
                      class="w-11 h-11 object-contain"
                    />
                    <div class="text-left">
                      <div class="text-[11px] font-bold uppercase tracking-wider text-[#0f5298]">
                        Kementerian Pendidikan Dasar dan Menengah
                      </div>
                      <div class="text-[13px] font-extrabold text-[#d87b1e]">
                        Pusat Prestasi Nasional
                      </div>
                    </div>
                  </div>

                  <div class="border-t border-b border-sky-200 py-4 space-y-2">
                    <div class="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      Sertifikat Elektronik · No. {{ cert.noDokumen }}
                    </div>
                    <div class="text-[12px] text-slate-600">Diberikan kepada:</div>
                    <h3 class="text-[22px] font-extrabold text-slate-900 tracking-tight">
                      {{ cert.namaLengkap }}
                    </h3>
                    <p class="text-[13px] font-semibold text-slate-700">
                      {{ cert.instansi }} · NISN/ID: <span class="tabular-nums">{{ cert.nisn }}</span>
                    </p>
                    <p class="text-[13px] text-slate-600 pt-1 leading-relaxed max-w-lg mx-auto">
                      Atas partisipasi dan prestasi sebagai <strong>{{ cert.sebagai }}</strong>
                      @if (cert.bidang) { bidang <strong>{{ cert.bidang }}</strong> }
                      pada ajang <strong>{{ cert.namaDokumen }}</strong> ({{ cert.jenjang }}).
                    </p>
                  </div>

                  <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-left pt-1">
                    <!-- Deterministic QR Verification SVG -->
                    <div class="flex items-center gap-3">
                      <svg
                        viewBox="0 0 36 36"
                        class="w-14 h-14 border border-slate-300 bg-white p-1 rounded shrink-0"
                        aria-label="Kode QR Verifikasi Sertifikat"
                      >
                        <rect x="2" y="2" width="10" height="10" fill="#0f172a" />
                        <rect x="4" y="4" width="6" height="6" fill="#ffffff" />
                        <rect x="5" y="5" width="4" height="4" fill="#0f172a" />
                        <rect x="24" y="2" width="10" height="10" fill="#0f172a" />
                        <rect x="26" y="4" width="6" height="6" fill="#ffffff" />
                        <rect x="27" y="5" width="4" height="4" fill="#0f172a" />
                        <rect x="2" y="24" width="10" height="10" fill="#0f172a" />
                        <rect x="4" y="26" width="6" height="6" fill="#ffffff" />
                        <rect x="5" y="27" width="4" height="4" fill="#0f172a" />
                        <rect x="15" y="4" width="3" height="3" fill="#0f172a" />
                        <rect x="19" y="8" width="3" height="3" fill="#0f172a" />
                        <rect x="14" y="14" width="4" height="4" fill="#0f172a" />
                        <rect x="20" y="14" width="4" height="4" fill="#0f172a" />
                        <rect x="4" y="15" width="4" height="4" fill="#0f172a" />
                        <rect x="26" y="16" width="4" height="4" fill="#0f172a" />
                        <rect x="15" y="22" width="4" height="4" fill="#0f172a" />
                        <rect x="22" y="24" width="5" height="5" fill="#0f172a" />
                        <rect x="29" y="26" width="5" height="5" fill="#0f172a" />
                        <rect x="16" y="29" width="4" height="5" fill="#0f172a" />
                      </svg>
                      <div class="text-[11px] text-slate-600 leading-snug">
                        <div class="font-bold text-emerald-700">Tervalidasi SIMT Puspresnas</div>
                        <div class="font-mono">{{ cert.verificationCode }}</div>
                        <div>Terbit: {{ cert.tanggalTerbit }}</div>
                      </div>
                    </div>

                    <div class="text-right text-[11.5px] text-slate-600">
                      <div>Jakarta, {{ cert.tanggalTerbit }}</div>
                      <div class="font-bold text-slate-800 mt-3">Kepala Pusat Prestasi Nasional</div>
                      <div class="text-[11px] text-slate-500">Sekretariat Jenderal Kemendikdasmen</div>
                    </div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    (click)="printCertificate(cert)"
                    class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">print</mat-icon>
                    <span>Cetak / Simpan PDF</span>
                  </button>
                  <button
                    type="button"
                    (click)="downloadSvgCertificate(cert)"
                    class="puspres-cta-orange px-5 py-2 rounded-lg text-white text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer hover:brightness-105"
                  >
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">download</mat-icon>
                    <span>Unduh E-Sertifikat</span>
                  </button>
                </div>
              } @else {
                <!-- Step 1: Validation Input Form -->
                <div class="bg-sky-50 border border-sky-200 rounded-xl p-4 text-[13px] text-slate-700 space-y-1">
                  <div class="font-bold text-slate-900">{{ modalState.record.namaLengkap }}</div>
                  <div>{{ modalState.record.namaDokumen }} · {{ modalState.record.jenjang }}</div>
                  <div class="text-xs text-slate-500 tabular-nums">
                    No Dokumen: {{ modalState.record.noDokumen }} · Terdaftar: {{ modalState.record.maskedNisn }} / {{ modalState.record.maskedEmail }}
                  </div>
                </div>

                <form (submit)="submitValidation($event, modalState.record.id)" class="space-y-4">
                  <div>
                    <label for="validation-input" class="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Masukan Email atau NISN Anda untuk Validasi
                    </label>
                    <input
                      id="validation-input"
                      type="text"
                      [formControl]="validationInputControl"
                      placeholder="Contoh: 0084512325 atau alamat email lengkap"
                      class="w-full h-11 rounded-lg border border-slate-300 px-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  @if (validationError()) {
                    <div class="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] text-red-700 font-medium">
                      {{ validationError() }}
                    </div>
                  }

                  <div class="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      (click)="onClose()"
                      class="px-4 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 text-[13px] font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      [disabled]="validating()"
                      class="px-6 py-2 rounded-lg bg-[#1095cf] hover:bg-[#0d7eb0] text-white text-[13px] font-bold cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">check_circle</mat-icon>
                      <span>{{ validating() ? 'Memvalidasi...' : 'OK' }}</span>
                    </button>
                  </div>
                </form>
              }
            } @else {
              <!-- Sync Participant Data with DASHBOARD LOGIN CBT OSN -->
              <p class="text-[13px] text-slate-600 leading-relaxed">
                Hubungkan dan sinkronkan daftar peserta dari aplikasi <strong>DASHBOARD LOGIN CBT OSN</strong> agar langsung tersedia di tabel E-Sertifikat Puspresnas.
              </p>

              <!-- Mode Tabs -->
              <div class="flex flex-wrap gap-2 bg-slate-100 p-1 rounded-xl" role="tablist">
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="syncTab() === 'import'"
                  (click)="syncTab.set('import')"
                  [class]="syncTab() === 'import'
                    ? 'flex-1 px-3 py-2 rounded-lg bg-white text-slate-900 text-[12.5px] font-bold shadow-xs cursor-pointer'
                    : 'flex-1 px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 text-[12.5px] font-medium cursor-pointer'"
                >
                  Impor / Tempel CSV & JSON
                </button>
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="syncTab() === 'url'"
                  (click)="syncTab.set('url')"
                  [class]="syncTab() === 'url'
                    ? 'flex-1 px-3 py-2 rounded-lg bg-white text-slate-900 text-[12.5px] font-bold shadow-xs cursor-pointer'
                    : 'flex-1 px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 text-[12.5px] font-medium cursor-pointer'"
                >
                  Tarik dari URL App CBT OSN
                </button>
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="syncTab() === 'api'"
                  (click)="syncTab.set('api')"
                  [class]="syncTab() === 'api'
                    ? 'flex-1 px-3 py-2 rounded-lg bg-white text-slate-900 text-[12.5px] font-bold shadow-xs cursor-pointer'
                    : 'flex-1 px-3 py-2 rounded-lg text-slate-600 hover:text-slate-900 text-[12.5px] font-medium cursor-pointer'"
                >
                  Koneksi CBT OSN
                </button>
              </div>

              @if (syncTab() === 'import') {
                <div class="space-y-4">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label for="sync-doc-name" class="block text-[12px] font-semibold text-slate-700 mb-1">
                        Nama Dokumen Default
                      </label>
                      <input
                        id="sync-doc-name"
                        type="text"
                        [formControl]="defaultDocNameControl"
                        class="w-full h-9 rounded-lg border border-slate-300 px-3 text-[12.5px] text-slate-800 focus:outline-none focus:border-[#1095cf]"
                      />
                    </div>
                    <div>
                      <label for="sync-doc-no" class="block text-[12px] font-semibold text-slate-700 mb-1">
                        Nomor Dokumen Default
                      </label>
                      <input
                        id="sync-doc-no"
                        type="text"
                        [formControl]="defaultDocNoControl"
                        class="w-full h-9 rounded-lg border border-slate-300 px-3 text-[12.5px] text-slate-800 focus:outline-none focus:border-[#1095cf]"
                      />
                    </div>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <label for="cbt-file-upload" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[12px] font-semibold text-slate-700 cursor-pointer">
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">upload_file</mat-icon>
                      <span>Pilih File CSV / JSON CBT OSN</span>
                      <input
                        id="cbt-file-upload"
                        type="file"
                        accept=".csv,.json,.txt"
                        (change)="onFileSelected($event)"
                        class="sr-only"
                      />
                    </label>

                    <button
                      type="button"
                      (click)="loadSampleCsv()"
                      class="text-[12px] font-semibold text-[#1095cf] hover:underline cursor-pointer"
                    >
                      Muat Contoh Data Peserta CBT OSN
                    </button>
                  </div>

                  <div>
                    <label for="cbt-raw-text" class="block text-[12px] font-semibold text-slate-700 mb-1">
                      Data Peserta CBT OSN (CSV atau JSON)
                    </label>
                    <textarea
                      id="cbt-raw-text"
                      rows="5"
                      [formControl]="rawDataControl"
                      placeholder="Tempel hasil ekspor peserta dari DASHBOARD LOGIN CBT OSN (kolom: nama_lengkap, nisn, email, sekolah, jenjang, bidang, sebagai)..."
                      class="w-full rounded-lg border border-slate-300 p-3 text-[12px] font-mono text-slate-800 focus:outline-none focus:border-[#1095cf]"
                    ></textarea>
                  </div>

                  @if (parsedPreview().length > 0) {
                    <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 space-y-2">
                      <div class="text-[12px] font-bold text-emerald-800 tabular-nums">
                        Siap disinkronkan: {{ parsedPreview().length }} peserta CBT OSN
                      </div>
                      <div class="max-h-32 overflow-y-auto divide-y divide-emerald-100 text-[11.5px] text-slate-700">
                        @for (p of parsedPreview(); track p.id) {
                          <div class="py-1.5 flex items-center justify-between gap-2">
                            <span class="font-semibold truncate">{{ p.namaLengkap }} · {{ p.instansi }}</span>
                            <span class="text-slate-500 shrink-0 tabular-nums">{{ p.jenjang }} · {{ p.bidang }}</span>
                          </div>
                        }
                      </div>
                    </div>
                  }
                </div>
              } @else if (syncTab() === 'url') {
                <div class="space-y-4">
                  <div>
                    <label for="remote-url" class="block text-[12.5px] font-semibold text-slate-700 mb-1">
                      URL API / Ekspor JSON Aplikasi DASHBOARD LOGIN CBT OSN
                    </label>
                    <input
                      id="remote-url"
                      type="url"
                      [formControl]="remoteUrlControl"
                      placeholder="https://url-app-cbt-osn.run.app/api/peserta"
                      class="w-full h-10 rounded-lg border border-slate-300 px-3 text-[13px] text-slate-800 focus:outline-none focus:border-[#1095cf]"
                    />
                  </div>
                  <div>
                    <label for="remote-token" class="block text-[12.5px] font-semibold text-slate-700 mb-1">
                      PUSPRESNAS_SYNC_TOKEN Opsional (Otomatis memakai Secrets server jika dikosongkan)
                    </label>
                    <input
                      id="remote-token"
                      type="password"
                      [formControl]="remoteTokenControl"
                      placeholder="Kosongkan untuk memakai PUSPRESNAS_SYNC_TOKEN server"
                      class="w-full h-10 rounded-lg border border-slate-300 px-3 text-[13px] text-slate-800 focus:outline-none focus:border-[#1095cf]"
                    />
                  </div>
                  <div class="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      (click)="fetchFromRemoteApp(false)"
                      [disabled]="syncBusy()"
                      class="px-4 py-2 rounded-lg bg-[#1095cf] hover:bg-[#0d7eb0] text-white text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">cloud_download</mat-icon>
                      <span>{{ syncBusy() ? 'Mengambil Data...' : 'Ambil & Pratinjau Data CBT OSN' }}</span>
                    </button>

                    @if (connectionInfo().remoteExportConfigured) {
                      <button
                        type="button"
                        (click)="fetchFromRemoteApp(true)"
                        [disabled]="syncBusy()"
                        class="px-4 py-2 rounded-lg border border-[#1095cf] text-[#0f5298] hover:bg-sky-50 text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">sync</mat-icon>
                        <span>Tarik dari PUSPRESNAS_EXPORT_URL</span>
                      </button>
                    }
                  </div>

                  @if (remotePreview().length > 0) {
                    <div class="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-[12px] text-emerald-800 font-semibold tabular-nums">
                      Berhasil mengambil {{ remotePreview().length }} peserta dari DASHBOARD LOGIN CBT OSN. Klik "Terapkan Sinkronisasi" di bawah untuk menyimpan.
                    </div>
                  }
                </div>
              } @else {
                <div class="space-y-3 text-[12.5px] text-slate-700">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <p class="text-[12.5px] text-slate-600">
                      Salin variabel berikut ke <strong>Settings → Secrets</strong> pada aplikasi <strong>DASHBOARD LOGIN CBT OSN</strong>:
                    </p>
                    <button
                      type="button"
                      (click)="copyConnectionEnv()"
                      class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[12px] font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <mat-icon class="!text-[16px] !w-[16px] !h-[16px]">content_copy</mat-icon>
                      <span>{{ copiedEnv() ? 'Tersalin' : 'Salin Env Koneksi' }}</span>
                    </button>
                  </div>

                  <div class="rounded-xl border border-slate-200 bg-slate-50 divide-y divide-slate-200 text-[12px]">
                    <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <span class="font-mono font-bold text-slate-800">PUSPRESNAS_APP_URL</span>
                      <span class="font-mono text-[11.5px] text-sky-800 break-all">{{ connectionInfo().appUrl }}</span>
                    </div>
                    <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <span class="font-mono font-bold text-slate-800">PUSPRESNAS_WEBHOOK_URL</span>
                      <span class="font-mono text-[11.5px] text-sky-800 break-all">{{ connectionInfo().webhookUrl }}</span>
                    </div>
                    <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <span class="font-mono font-bold text-slate-800">PUSPRESNAS_EXPORT_URL</span>
                      <span class="font-mono text-[11.5px] text-sky-800 break-all">{{ connectionInfo().exportUrl }}</span>
                    </div>
                    <div class="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <span class="font-mono font-bold text-slate-800">PUSPRESNAS_SYNC_TOKEN</span>
                      <span
                        [class]="connectionInfo().tokenConfigured
                          ? 'inline-flex items-center gap-1 text-[11.5px] font-semibold text-emerald-700'
                          : 'inline-flex items-center gap-1 text-[11.5px] font-semibold text-amber-700'"
                      >
                        <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">
                          {{ connectionInfo().tokenConfigured ? 'verified_user' : 'key' }}
                        </mat-icon>
                        <span>
                          {{ connectionInfo().tokenConfigured
                            ? 'Aktif di Server Secrets (Bearer Auth wajib)'
                            : 'Setel nilai token rahasia yang sama di Secrets kedua app' }}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div class="rounded-lg bg-slate-900 text-sky-200 p-3 font-mono text-[11px] overflow-x-auto whitespace-pre">{{ connectionSnippet() }}</div>
                  <div class="rounded-lg bg-slate-100 border border-slate-200 p-3 font-mono text-[11px] text-slate-800 overflow-x-auto whitespace-pre">{{ apiSampleJson }}</div>
                </div>
              }

              @if (syncFeedback()) {
                <div
                  [class]="syncFeedback()!.ok
                    ? 'rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-[12.5px] text-emerald-800 font-medium'
                    : 'rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] text-red-700 font-medium'"
                >
                  {{ syncFeedback()!.message }}
                </div>
              }

              <div class="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  (click)="onClose()"
                  class="px-4 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-50 text-[13px] font-semibold cursor-pointer"
                >
                  Tutup
                </button>
                @if (syncTab() !== 'api') {
                  <button
                    type="button"
                    (click)="applySync()"
                    [disabled]="syncBusy()"
                    class="puspres-cta-orange px-5 py-2 rounded-lg text-white text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">sync_alt</mat-icon>
                    <span>{{ syncBusy() ? 'Menyinkronkan...' : 'Terapkan Sinkronisasi' }}</span>
                  </button>
                }
              </div>
            }
          </div>
        </dialog>
      </div>
    }
  `,
})
export class ESertifikatModalComponent {
  private readonly store = inject(ESertifikatStore);

  mode = input<ESertifikatModalMode>(null);
  closeModal = output<void>();

  readonly validationInputControl = new FormControl('', { nonNullable: true });
  readonly validating = signal(false);
  readonly validationError = signal<string | null>(null);
  readonly verifiedCert = signal<VerifiedCertificate | null>(null);

  readonly syncTab = signal<'import' | 'url' | 'api'>('import');
  readonly defaultDocNameControl = new FormControl('OSN TINGKAT KABUPATEN/KOTA SMA 2026', {
    nonNullable: true,
  });
  readonly defaultDocNoControl = new FormControl('2415/J7/OSN/2026', { nonNullable: true });
  readonly rawDataControl = new FormControl('', { nonNullable: true });
  readonly remoteUrlControl = new FormControl('', { nonNullable: true });
  readonly remoteTokenControl = new FormControl('', { nonNullable: true });

  readonly remotePreview = signal<ESertifikatRecord[]>([]);
  readonly syncBusy = signal(false);
  readonly syncFeedback = signal<{ ok: boolean; message: string } | null>(null);
  readonly rawDataTick = signal(0);
  readonly copiedEnv = signal(false);

  readonly apiSampleJson = `{
  "participants": [
    {
      "nama_lengkap": "AHMAD FAUZI RAMADHAN",
      "nisn": "0084512325",
      "email": "ahmad.fauzi@siswa.kemdikdasmen.id",
      "sekolah": "SMAN 8 JAKARTA",
      "jenjang": "SMA",
      "bidang": "Informatika",
      "sebagai": "Peserta",
      "nama_dokumen": "OSN TINGKAT KABUPATEN/KOTA SMA 2026"
    }
  ]
}`;

  constructor() {
    this.rawDataControl.valueChanges.subscribe(() => {
      this.rawDataTick.update((n) => n + 1);
    });
    effect(() => {
      this.mode();
      this.validationInputControl.setValue('');
      this.validationError.set(null);
      this.verifiedCert.set(null);
      this.syncFeedback.set(null);
      this.copiedEnv.set(false);
    });
  }

  readonly parsedPreview = computed(() => {
    this.rawDataTick();
    return parseCbtOsnParticipants(this.rawDataControl.value, {
      namaDokumen: this.defaultDocNameControl.value,
      noDokumen: this.defaultDocNoControl.value,
    });
  });

  readonly connectionInfo = computed(() => {
    const cfg = this.store.cbtConfig();
    const fallbackOrigin = typeof window !== 'undefined' ? window.location.origin : '';
    const appUrl = cfg.appUrl || fallbackOrigin;
    const webhookUrl = cfg.webhookUrl.startsWith('http')
      ? cfg.webhookUrl
      : `${appUrl}${cfg.webhookUrl}`;
    const exportUrl = cfg.exportUrl.startsWith('http') ? cfg.exportUrl : `${appUrl}${cfg.exportUrl}`;
    return {
      appUrl,
      webhookUrl,
      exportUrl,
      tokenConfigured: cfg.tokenConfigured,
      remoteExportConfigured: cfg.remoteExportConfigured,
    };
  });

  readonly connectionSnippet = computed(() => {
    const info = this.connectionInfo();
    return [
      `PUSPRESNAS_APP_URL="${info.appUrl}"`,
      `PUSPRESNAS_WEBHOOK_URL="${info.webhookUrl}"`,
      `PUSPRESNAS_EXPORT_URL="${info.exportUrl}"`,
      `PUSPRESNAS_SYNC_TOKEN="<SAMAKAN_DENGAN_SECRETS>"`,
    ].join('\n');
  });

  async copyConnectionEnv(): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(this.connectionSnippet());
      this.copiedEnv.set(true);
      this.syncFeedback.set({
        ok: true,
        message: 'Konfigurasi PUSPRESNAS_* berhasil disalin ke clipboard.',
      });
    } catch {
      this.syncFeedback.set({
        ok: false,
        message: 'Gagal menyalin otomatis. Salin nilai dari daftar di atas secara manual.',
      });
    }
  }

  onClose(): void {
    this.validationInputControl.setValue('');
    this.validationError.set(null);
    this.verifiedCert.set(null);
    this.syncFeedback.set(null);
    this.copiedEnv.set(false);
    this.closeModal.emit();
  }

  async submitValidation(event: Event, recordId: string): Promise<void> {
    event.preventDefault();
    const val = this.validationInputControl.value.trim();
    if (!val) {
      this.validationError.set('Harap masukkan Email atau NISN Anda untuk validasi.');
      return;
    }

    this.validating.set(true);
    this.validationError.set(null);
    try {
      const result = await this.store.validateCertificate(recordId, val);
      if (result.valid && result.certificate) {
        this.verifiedCert.set(result.certificate);
      } else {
        this.validationError.set(result.message ?? 'Email atau NISN tidak valid.');
      }
    } catch {
      this.validationError.set('Terjadi kesalahan jaringan saat memvalidasi data.');
    } finally {
      this.validating.set(false);
    }
  }

  loadSampleCsv(): void {
    this.rawDataControl.setValue(SAMPLE_CBT_OSN_CSV);
    this.syncFeedback.set(null);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      this.rawDataControl.setValue(text);
      this.syncFeedback.set(null);
    };
    reader.readAsText(file);
  }

  async fetchFromRemoteApp(useServerExportUrl = false): Promise<void> {
    const url = this.remoteUrlControl.value.trim();
    if (!useServerExportUrl && !url) {
      this.syncFeedback.set({
        ok: false,
        message: 'Masukkan URL endpoint API dari aplikasi DASHBOARD LOGIN CBT OSN.',
      });
      return;
    }

    this.syncBusy.set(true);
    this.syncFeedback.set(null);
    try {
      const res = await this.store.fetchRemoteParticipants(
        url,
        this.remoteTokenControl.value,
        {
          namaDokumen: this.defaultDocNameControl.value,
          noDokumen: this.defaultDocNoControl.value,
        },
        useServerExportUrl,
      );
      if (res.ok && res.participants) {
        this.remotePreview.set(res.participants);
      } else {
        this.remotePreview.set([]);
        this.syncFeedback.set({
          ok: false,
          message: res.message ?? 'Gagal mengambil data peserta dari URL tersebut.',
        });
      }
    } catch {
      this.syncFeedback.set({
        ok: false,
        message: 'Gagal menghubungi server untuk mengambil data remote.',
      });
    } finally {
      this.syncBusy.set(false);
    }
  }

  async applySync(): Promise<void> {
    this.syncBusy.set(true);
    this.syncFeedback.set(null);
    try {
      const defaults = {
        namaDokumen: this.defaultDocNameControl.value,
        noDokumen: this.defaultDocNoControl.value,
      };
      const payload =
        this.syncTab() === 'url'
          ? { participants: this.remotePreview(), sourceApp: 'DASHBOARD LOGIN CBT OSN (URL)' }
          : { rawInput: this.rawDataControl.value, sourceApp: 'DASHBOARD LOGIN CBT OSN' };

      const res = await this.store.syncParticipants(payload, defaults);
      if (res.ok) {
        this.syncFeedback.set({
          ok: true,
          message: `Berhasil menyinkronkan ${res.syncedCount} peserta CBT OSN ke portal E-Sertifikat.`,
        });
      } else {
        this.syncFeedback.set({
          ok: false,
          message: res.message ?? 'Pastikan data peserta terisi dengan format CSV atau JSON yang valid.',
        });
      }
    } catch {
      this.syncFeedback.set({
        ok: false,
        message: 'Terjadi kesalahan saat menyimpan sinkronisasi peserta.',
      });
    } finally {
      this.syncBusy.set(false);
    }
  }

  downloadSvgCertificate(cert: VerifiedCertificate): void {
    if (typeof document === 'undefined') {
      return;
    }
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="790" viewBox="0 0 1120 790">
      <rect width="1120" height="790" fill="#ffffff"/>
      <rect x="24" y="24" width="1072" height="742" rx="16" fill="none" stroke="#1086c8" stroke-width="6"/>
      <rect x="38" y="38" width="1044" height="714" rx="12" fill="none" stroke="#e18a29" stroke-width="2"/>
      <text x="560" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#0f5298">KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH</text>
      <text x="560" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="800" fill="#d87b1e">PUSAT PRESTASI NASIONAL</text>
      <text x="560" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="800" fill="#0f172a">SERTIFIKAT ELEKTRONIK</text>
      <text x="560" y="256" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">Nomor: ${esc(cert.noDokumen)}</text>
      <text x="560" y="325" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#475569">Diberikan kepada:</text>
      <text x="560" y="382" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" font-weight="800" fill="#0f172a">${esc(cert.namaLengkap)}</text>
      <text x="560" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="600" fill="#334155">${esc(cert.instansi)} · NISN: ${esc(cert.nisn)}</text>
      <text x="560" y="490" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#334155">Sebagai ${esc(cert.sebagai)} ${cert.bidang ? 'Bidang ' + esc(cert.bidang) : ''}</text>
      <text x="560" y="528" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#1086c8">${esc(cert.namaDokumen)} (${esc(cert.jenjang)})</text>
      <text x="120" y="675" font-family="monospace" font-size="14" fill="#047857">Tervalidasi SIMT: ${esc(cert.verificationCode)}</text>
      <text x="980" y="640" text-anchor="end" font-family="Arial, sans-serif" font-size="16" fill="#475569">Jakarta, ${esc(cert.tanggalTerbit)}</text>
      <text x="980" y="685" text-anchor="end" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#0f172a">Kepala Pusat Prestasi Nasional</text>
    </svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `e-sertifikat-${cert.nisn}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  printCertificate(cert: VerifiedCertificate): void {
    if (typeof window !== 'undefined') {
      document.title = `E-Sertifikat ${cert.namaLengkap} - Puspresnas`;
      window.print();
    }
  }
}
