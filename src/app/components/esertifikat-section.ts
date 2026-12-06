import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import {
  ESertifikatPublicRecord,
  JENIS_EVENT_OPTIONS,
  JENJANG_OPTIONS,
  SEBAGAI_OPTIONS,
} from '../data/esertifikat-data';
import {
  filterAndSortPublicRecords,
  getUniqueDocumentNames,
  paginateList,
  SortColumn,
  SortDirection,
} from '../data/esertifikat-logic';
import { ESertifikatStore } from '../data/esertifikat-store';

@Component({
  selector: 'app-esertifikat-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  template: `
    <section
      id="esertifikat-portal"
      class="relative z-10 -mt-px bg-[#eef7fc] pt-6 pb-8 px-4"
      aria-labelledby="heading-esertifikat"
    >
      <div class="max-w-[1140px] mx-auto bg-white rounded-2xl border border-sky-100 shadow-sm p-5 sm:p-8">
        <!-- Official e-Cert Header -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-200">
          <div class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div class="flex items-center shrink-0">
              <div class="w-12 h-12 rounded-full bg-white border-2 border-[#0f5298] p-1 flex items-center justify-center relative z-10 shadow-xs">
                <img
                  src="/src/assets/logos/tut-wuri-handayani.svg"
                  alt="Lambang Tut Wuri Handayani"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-contain"
                />
              </div>
              <div class="-ml-3 pl-5 pr-4 py-1.5 rounded-r-full bg-[#1086c8] text-white leading-tight shadow-xs">
                <div class="text-[11px] font-extrabold tracking-wide uppercase">Pusat Prestasi Nasional</div>
                <div class="text-[9.5px] font-medium text-sky-100 uppercase">Kemendikdasmen · e-Sertifikat</div>
              </div>
            </div>

            <div>
              <h2 id="heading-esertifikat" class="text-[20px] sm:text-[23px] font-bold text-slate-800 tracking-tight leading-snug">
                Unduh Sertifikat Elektronik
              </h2>
              <p class="text-[13px] text-slate-600 mt-0.5">
                Cari berdasarkan nama, instansi, alamat surel atau NISN/NIM/NIP anda.
              </p>
            </div>
          </div>

          <div class="flex items-center gap-3 shrink-0">
            <button
              type="button"
              (click)="openSyncModal.emit()"
              class="puspres-cta-orange inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-bold text-white hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">sync</mat-icon>
              <span>Sinkronkan Data CBT OSN</span>
            </button>
          </div>
        </div>

        <!-- 4 Filter Dropdowns matching esertifikat.pusatprestasinasional.kemendikdasmen.go.id -->
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label for="filter-jenjang" class="sr-only">Pilih Jenjang</label>
            <select
              id="filter-jenjang"
              [formControl]="jenjangControl"
              class="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-[13px] text-slate-700 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
            >
              <option value="">[ Pilih Jenjang ]</option>
              @for (opt of jenjangOptions; track opt) {
                <option [value]="opt">{{ opt }}</option>
              }
            </select>
          </div>

          <div>
            <label for="filter-jenis-event" class="sr-only">Pilih Jenis Event</label>
            <select
              id="filter-jenis-event"
              [formControl]="jenisEventControl"
              class="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-[13px] text-slate-700 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
            >
              <option value="">[ Pilih Jenis Event ]</option>
              @for (opt of jenisEventOptions; track opt) {
                <option [value]="opt">{{ opt }}</option>
              }
            </select>
          </div>

          <div>
            <label for="filter-sebagai" class="sr-only">Pilih Sebagai</label>
            <select
              id="filter-sebagai"
              [formControl]="sebagaiControl"
              class="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-[13px] text-slate-700 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
            >
              <option value="">[ Pilih Sebagai ]</option>
              @for (opt of sebagaiOptions; track opt) {
                <option [value]="opt">{{ opt }}</option>
              }
            </select>
          </div>

          <div>
            <label for="filter-dokumen" class="sr-only">Pilih Event atau Dokumen</label>
            <select
              id="filter-dokumen"
              [formControl]="dokumenControl"
              class="w-full h-10 rounded-md border border-slate-300 bg-white px-3 text-[13px] text-slate-700 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
            >
              <option value="">[ Pilih Event/Dokumen ]</option>
              @for (doc of documentOptions(); track doc) {
                <option [value]="doc">{{ doc }}</option>
              }
            </select>
          </div>
        </div>

        <!-- Search Input + Red Reset Button -->
        <div class="mt-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div class="relative flex-1">
            <label for="esertifikat-search" class="sr-only">Kata kunci sertifikat</label>
            <input
              id="esertifikat-search"
              type="text"
              [formControl]="queryControl"
              placeholder="Ketik nama, instansi, alamat surel atau NISN/NIM/NIP anda."
              class="w-full h-10 rounded-md border border-slate-300 bg-white pl-3.5 pr-9 text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1095cf] focus:ring-2 focus:ring-sky-100"
            />
            <mat-icon
              class="!text-[18px] !w-[18px] !h-[18px] text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </mat-icon>
          </div>

          <button
            type="button"
            (click)="resetFilters()"
            class="h-10 px-6 rounded-md bg-[#dc2626] hover:bg-[#b91c1c] text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5"
          >
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">restart_alt</mat-icon>
            <span>Reset</span>
          </button>
        </div>

        <!-- Data Table -->
        <div class="mt-5 overflow-x-auto border-t border-slate-200">
          <table class="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr class="border-b-2 border-slate-800 text-slate-800">
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('index')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>#</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('index') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('noDokumen')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>No Dokumen</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('noDokumen') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('jenjang')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>Jenjang</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('jenjang') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('namaDokumen')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>Nama Dokumen</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('namaDokumen') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('namaLengkap')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>Nama Lengkap</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('namaLengkap') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('nisn')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>NISN/NIM/NIP</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('nisn') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold whitespace-nowrap">
                  <button type="button" (click)="toggleSort('email')" class="inline-flex items-center gap-1 cursor-pointer hover:text-[#1095cf]">
                    <span>Alamat Surel</span>
                    <span class="text-[10px] text-slate-400">{{ sortMark('email') }}</span>
                  </button>
                </th>
                <th class="py-3 px-2.5 font-bold text-center whitespace-nowrap">Dokumen</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              @if (pagedData().items.length === 0) {
                <tr>
                  <td colspan="8" class="py-10 px-4 text-center text-slate-500">
                    <div class="font-semibold text-slate-700">Tidak ada data sertifikat yang sesuai filter pencarian.</div>
                    <div class="text-xs mt-1">
                      Coba ubah kata kunci atau klik tombol Reset untuk menampilkan seluruh peserta.
                    </div>
                  </td>
                </tr>
              } @else {
                @for (row of pagedData().items; track row.id; let idx = $index) {
                  <tr class="hover:bg-sky-50/50 transition-colors">
                    <td class="py-3 px-2.5 text-slate-600 tabular-nums">
                      {{ pagedData().startIdx + idx }}
                    </td>
                    <td class="py-3 px-2.5 text-slate-700 tabular-nums whitespace-nowrap">
                      {{ row.noDokumen }}
                    </td>
                    <td class="py-3 px-2.5 font-semibold text-slate-700 whitespace-nowrap">
                      {{ row.jenjang }}
                    </td>
                    <td class="py-3 px-2.5 text-slate-700 min-w-[200px]">
                      <div class="font-medium text-slate-800">{{ row.namaDokumen }}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">
                        {{ row.sebagai }}@if (row.bidang) { · {{ row.bidang }} }
                      </div>
                    </td>
                    <td class="py-3 px-2.5 text-slate-800 min-w-[180px]">
                      <div class="font-semibold">{{ row.namaLengkap }}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">{{ row.instansi }}</div>
                    </td>
                    <td class="py-3 px-2.5 text-slate-600 font-mono text-[12px] tabular-nums whitespace-nowrap">
                      {{ row.maskedNisn }}
                    </td>
                    <td class="py-3 px-2.5 text-slate-600 text-[12px] whitespace-nowrap">
                      {{ row.maskedEmail }}
                    </td>
                    <td class="py-3 px-2.5 text-center">
                      <button
                        type="button"
                        (click)="requestDownload.emit(row)"
                        [attr.aria-label]="'Validasi dan unduh sertifikat ' + row.namaLengkap"
                        title="Validasi & Unduh E-Sertifikat"
                        class="w-9 h-9 rounded-md border border-slate-200 bg-white hover:border-[#1095cf] hover:bg-sky-50 text-slate-700 hover:text-[#1095cf] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">description</mat-icon>
                      </button>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>

        <!-- Pagination Footer -->
        <div class="mt-4 pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-slate-600">
          <div class="tabular-nums">
            Menampilkan <strong>{{ pagedData().startIdx }}</strong> sampai <strong>{{ pagedData().endIdx }}</strong>
            dari <strong>{{ filteredRecords().length }}</strong> entri
            @if (store.cbtOsnCount() > 0) {
              <span> · {{ store.cbtOsnCount() }} peserta terhubung CBT OSN</span>
            }
          </div>

          <div class="flex items-center gap-1.5 tabular-nums">
            <button
              type="button"
              (click)="goToPage(currentPage() - 1)"
              [disabled]="pagedData().currentPage <= 1"
              aria-label="Halaman sebelumnya"
              class="px-2.5 py-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ‹
            </button>

            @for (pageNum of pageNumbers(); track pageNum) {
              <button
                type="button"
                (click)="goToPage(pageNum)"
                [class]="pageNum === pagedData().currentPage
                  ? 'px-3 py-1.5 rounded border border-[#1095cf] bg-[#1095cf] text-white font-bold cursor-pointer'
                  : 'px-3 py-1.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'"
              >
                {{ pageNum }}
              </button>
            }

            <button
              type="button"
              (click)="goToPage(currentPage() + 1)"
              [disabled]="pagedData().currentPage >= pagedData().totalPages"
              aria-label="Halaman berikutnya"
              class="px-2.5 py-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ESertifikatSectionComponent {
  readonly store = inject(ESertifikatStore);
  private readonly destroyRef = inject(DestroyRef);

  readonly jenjangOptions = JENJANG_OPTIONS;
  readonly jenisEventOptions = JENIS_EVENT_OPTIONS;
  readonly sebagaiOptions = SEBAGAI_OPTIONS;

  readonly jenjangControl = new FormControl('', { nonNullable: true });
  readonly jenisEventControl = new FormControl('', { nonNullable: true });
  readonly sebagaiControl = new FormControl('', { nonNullable: true });
  readonly dokumenControl = new FormControl('', { nonNullable: true });
  readonly queryControl = new FormControl('', { nonNullable: true });

  readonly filterTrigger = signal(0);
  readonly sortColumn = signal<SortColumn>('index');
  readonly sortDirection = signal<SortDirection>('asc');
  readonly currentPage = signal(1);
  readonly pageSize = 8;

  requestDownload = output<ESertifikatPublicRecord>();
  openSyncModal = output<void>();

  constructor() {
    const bump = () => {
      this.currentPage.set(1);
      this.filterTrigger.update((n) => n + 1);
    };
    this.jenjangControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(bump);
    this.jenisEventControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(bump);
    this.sebagaiControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(bump);
    this.dokumenControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(bump);
    this.queryControl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(bump);
  }

  readonly documentOptions = computed(() => {
    return getUniqueDocumentNames(this.store.records());
  });

  readonly filteredRecords = computed(() => {
    this.filterTrigger();
    return filterAndSortPublicRecords(
      this.store.records(),
      {
        jenjang: this.jenjangControl.value,
        jenisEvent: this.jenisEventControl.value,
        sebagai: this.sebagaiControl.value,
        namaDokumen: this.dokumenControl.value,
        query: this.queryControl.value,
      },
      {
        column: this.sortColumn(),
        direction: this.sortDirection(),
      },
    );
  });

  readonly pagedData = computed(() => {
    return paginateList(this.filteredRecords(), this.currentPage(), this.pageSize);
  });

  readonly pageNumbers = computed(() => {
    const total = this.pagedData().totalPages;
    const pages: number[] = [];
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
    return pages;
  });

  toggleSort(col: SortColumn): void {
    if (this.sortColumn() === col) {
      this.sortDirection.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortColumn.set(col);
      this.sortDirection.set('asc');
    }
  }

  sortMark(col: SortColumn): string {
    if (this.sortColumn() !== col) {
      return '↑↓';
    }
    return this.sortDirection() === 'asc' ? '↑' : '↓';
  }

  goToPage(page: number): void {
    const total = this.pagedData().totalPages;
    if (page >= 1 && page <= total) {
      this.currentPage.set(page);
    }
  }

  resetFilters(): void {
    this.jenjangControl.setValue('');
    this.jenisEventControl.setValue('');
    this.sebagaiControl.setValue('');
    this.dokumenControl.setValue('');
    this.queryControl.setValue('');
    this.sortColumn.set('index');
    this.sortDirection.set('asc');
    this.currentPage.set(1);
    this.filterTrigger.update((n) => n + 1);
  }
}
