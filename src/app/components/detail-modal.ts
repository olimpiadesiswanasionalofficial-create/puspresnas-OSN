import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  BeritaItem,
  JenjangItem,
  KategoriAjang,
  MtnProgram,
  NavSubItem,
  PengumumanItem,
  PosterItem,
  VideoItem,
} from '../data/puspresnas-data';
import { formatIndonesianViews, SearchResult } from '../data/puspresnas-logic';

export type ModalPayload =
  | { kind: 'berita'; item: BeritaItem }
  | { kind: 'all-berita'; items: BeritaItem[] }
  | { kind: 'pengumuman'; item: PengumumanItem }
  | { kind: 'all-pengumuman'; items: PengumumanItem[] }
  | { kind: 'jenjang'; item: JenjangItem }
  | { kind: 'program'; item: MtnProgram }
  | { kind: 'kategori'; item: KategoriAjang }
  | { kind: 'nav-info'; item: NavSubItem }
  | { kind: 'poster'; item: PosterItem }
  | { kind: 'all-posters'; items: PosterItem[] }
  | { kind: 'video'; title: string; description: string; youtubeUrl: string; duration?: string }
  | { kind: 'all-videos'; items: VideoItem[] }
  | { kind: 'search'; query: string; results: SearchResult[] }
  | { kind: 'ult' };

@Component({
  selector: 'app-detail-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  host: {
    '(document:keydown.escape)': 'closeModal.emit()',
  },
  template: `
    @if (modal(); as data) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button
          type="button"
          tabindex="-1"
          aria-label="Tutup jendela modal"
          (click)="closeModal.emit()"
          class="fixed inset-0 bg-slate-900/55 backdrop-blur-[2px] cursor-default border-0 p-0"
        ></button>
        <dialog
          open
          aria-modal="true"
          class="relative z-10 w-full max-w-2xl max-h-[86vh] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col m-0 p-0 text-slate-800"
        >
          <!-- Modal Header -->
          <div class="puspres-header-gradient px-6 py-4 flex items-center justify-between gap-4 text-white shrink-0">
            <div class="text-sm font-bold tracking-wide uppercase">
              @switch (data.kind) {
                @case ('berita') { Berita Prestasi }
                @case ('all-berita') { Indeks Berita Prestasi }
                @case ('pengumuman') { Kabar Prestasi }
                @case ('all-pengumuman') { Semua Pengumuman }
                @case ('jenjang') { Ajang Talenta · {{ data.item.label }} }
                @case ('program') { Manajemen Talenta Nasional }
                @case ('kategori') { Kategori Ajang Prestasi }
                @case ('nav-info') { Informasi Pusat Prestasi Nasional }
                @case ('poster') { Poster Prestasi }
                @case ('all-posters') { Galeri Poster Prestasi }
                @case ('video') { Video & Siniar Prestasi }
                @case ('all-videos') { Sinema Prestasi }
                @case ('search') { Hasil Pencarian }
                @case ('ult') { Unit Layanan Terpadu (ULT) }
              }
            </div>
            <button
              type="button"
              (click)="closeModal.emit()"
              aria-label="Tutup jendela"
              class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">close</mat-icon>
            </button>
          </div>

          <!-- Modal Body -->
          <div class="p-6 overflow-y-auto space-y-4">
            @switch (data.kind) {
              @case ('berita') {
                <img
                  [src]="data.item.imageUrl"
                  [alt]="data.item.title"
                  referrerpolicy="no-referrer"
                  class="w-full aspect-video object-cover rounded-xl"
                />
                <div class="flex items-center gap-3 text-xs text-slate-500 tabular-nums">
                  <span class="font-bold text-[#e18a29]">{{ data.item.category }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ data.item.date }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ formatViews(data.item.views) }} dibaca</span>
                </div>
                <h2 class="text-xl font-extrabold text-slate-900 leading-snug">
                  {{ data.item.title }}
                </h2>
                <div class="space-y-3 text-sm text-slate-700 leading-relaxed">
                  @for (para of data.item.body; track para) {
                    <p>{{ para }}</p>
                  }
                </div>
              }

              @case ('all-berita') {
                <div class="space-y-3">
                  @for (item of data.items; track item.id) {
                    <button
                      type="button"
                      (click)="selectSearchResult.emit({ type: 'Berita', id: item.id, title: item.title, subtitle: item.date })"
                      class="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#e18a29] hover:bg-amber-50/40 transition-colors flex items-center gap-3 cursor-pointer"
                    >
                      <img
                        [src]="item.imageUrl"
                        [alt]="item.title"
                        referrerpolicy="no-referrer"
                        class="w-24 h-16 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <div class="text-xs font-bold text-[#e18a29]">{{ item.date }} · {{ item.category }}</div>
                        <div class="text-sm font-bold text-slate-800 mt-0.5">{{ item.title }}</div>
                      </div>
                    </button>
                  }
                </div>
              }

              @case ('pengumuman') {
                <div class="bg-sky-50 border border-sky-200 rounded-xl p-4 text-sky-900 text-xs space-y-1 tabular-nums">
                  <div><strong>Nomor Surat:</strong> {{ data.item.documentNo }}</div>
                  <div><strong>Tanggal Terbit:</strong> {{ data.item.date }} · Jenjang {{ data.item.jenjang }}</div>
                  <div><strong>Dilihat:</strong> {{ formatViews(data.item.views) }} kali</div>
                </div>
                <h2 class="text-lg font-extrabold text-slate-900 leading-snug">
                  {{ data.item.title }}
                </h2>
                <p class="text-sm text-slate-700 leading-relaxed">
                  {{ data.item.summary }}
                </p>
              }

              @case ('all-pengumuman') {
                <div class="space-y-2.5">
                  @for (item of data.items; track item.id) {
                    <button
                      type="button"
                      (click)="selectSearchResult.emit({ type: 'Pengumuman', id: item.id, title: item.title, subtitle: item.date })"
                      class="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#1095cf] hover:bg-sky-50/50 transition-colors cursor-pointer"
                    >
                      <div class="text-xs font-bold text-[#1095cf] tabular-nums">{{ item.date }} · Jenjang {{ item.jenjang }}</div>
                      <div class="text-sm font-bold text-slate-800 mt-0.5">{{ item.title }}</div>
                    </button>
                  }
                </div>
              }

              @case ('jenjang') {
                <div class="flex items-center gap-3">
                  <span
                    [style.background-color]="data.item.bgColor"
                    class="px-4 py-1.5 rounded-full text-white font-extrabold text-sm"
                  >
                    {{ data.item.label }}
                  </span>
                  <h2 class="text-lg font-extrabold text-slate-900">{{ data.item.fullName }}</h2>
                </div>
                <p class="text-sm text-slate-600 leading-relaxed">{{ data.item.description }}</p>
                <div class="space-y-2.5 pt-2">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Daftar Ajang Talenta Utama</h3>
                  @for (comp of data.item.competitions; track comp.code) {
                    <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                      <div>
                        <div class="text-xs font-extrabold text-[#1095cf]">{{ comp.code }}</div>
                        <div class="text-sm font-bold text-slate-800">{{ comp.name }}</div>
                      </div>
                      <span class="text-xs font-medium text-slate-500 shrink-0">{{ comp.category }}</span>
                    </div>
                  }
                </div>
              }

              @case ('program') {
                <h2 class="text-xl font-extrabold text-slate-900">{{ data.item.title }}</h2>
                <p class="text-xs font-semibold text-[#1095cf]">{{ data.item.subtitle }}</p>
                <p class="text-sm text-slate-700 leading-relaxed">{{ data.item.summary }}</p>
                <ul class="space-y-2 pt-2 text-sm text-slate-700 list-disc pl-5">
                  @for (point of data.item.highlights; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              }

              @case ('kategori') {
                <h2 class="text-xl font-extrabold text-slate-900">{{ data.item.title }}</h2>
                <p class="text-sm text-slate-700 leading-relaxed">{{ data.item.description }}</p>
                <div class="space-y-2 pt-2">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Cakupan Ajang Kompetisi</h3>
                  <ul class="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                    @for (ev of data.item.events; track ev) {
                      <li>{{ ev }}</li>
                    }
                  </ul>
                </div>
              }

              @case ('nav-info') {
                <h2 class="text-xl font-extrabold text-slate-900">{{ data.item.label }}</h2>
                <p class="text-sm text-slate-700 leading-relaxed">{{ data.item.description }}</p>
                <ul class="space-y-2 pt-2 text-sm text-slate-700 list-disc pl-5">
                  @for (line of data.item.details; track line) {
                    <li>{{ line }}</li>
                  }
                </ul>
              }

              @case ('poster') {
                <div class="flex flex-col sm:flex-row gap-5 items-start">
                  <img
                    [src]="data.item.imageUrl"
                    [alt]="data.item.title"
                    referrerpolicy="no-referrer"
                    class="w-full sm:w-56 rounded-xl shadow-sm object-cover"
                  />
                  <div class="space-y-2">
                    <div class="text-xs font-bold text-[#e18a29]">{{ data.item.category }} · {{ data.item.author }}</div>
                    <h2 class="text-lg font-extrabold text-slate-900">{{ data.item.title }}</h2>
                    <p class="text-sm text-slate-600 leading-relaxed">{{ data.item.description }}</p>
                  </div>
                </div>
              }

              @case ('all-posters') {
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  @for (poster of data.items; track poster.id) {
                    <button
                      type="button"
                      (click)="selectSearchResult.emit({ type: 'Poster', id: poster.id, title: poster.title, subtitle: poster.author })"
                      class="rounded-xl border border-slate-200 overflow-hidden text-left hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <img [src]="poster.imageUrl" [alt]="poster.title" referrerpolicy="no-referrer" class="w-full aspect-[3/4] object-cover" />
                      <div class="p-3">
                        <div class="text-sm font-bold text-slate-800">{{ poster.title }}</div>
                        <div class="text-xs text-slate-500">{{ poster.author }}</div>
                      </div>
                    </button>
                  }
                </div>
              }

              @case ('video') {
                <div class="rounded-xl bg-slate-900 text-white p-6 text-center space-y-4">
                  <div class="w-14 h-14 rounded-full bg-[#ff0000] mx-auto flex items-center justify-center">
                    <mat-icon class="!text-[32px] !w-[32px] !h-[32px]">play_arrow</mat-icon>
                  </div>
                  <h2 class="text-lg font-bold leading-snug">{{ data.title }}</h2>
                  <p class="text-sm text-slate-300 leading-relaxed">{{ data.description }}</p>
                  <a
                    [href]="data.youtubeUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="puspres-cta-orange inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-bold text-white"
                  >
                    <span>Tonton di YouTube Puspresnas</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">open_in_new</mat-icon>
                  </a>
                </div>
              }

              @case ('all-videos') {
                <div class="space-y-3">
                  @for (v of data.items; track v.id) {
                    <button
                      type="button"
                      (click)="selectSearchResult.emit({ type: 'Video', id: v.id, title: v.title, subtitle: v.duration })"
                      class="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#e18a29] flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div class="text-xs font-bold text-[#e18a29]">{{ v.category }} · {{ v.duration }}</div>
                        <div class="text-sm font-bold text-slate-800 mt-0.5">{{ v.title }}</div>
                      </div>
                      <mat-icon class="text-[#ff0000] shrink-0">play_circle</mat-icon>
                    </button>
                  }
                </div>
              }

              @case ('search') {
                <div class="text-sm text-slate-600">
                  Menampilkan <strong class="tabular-nums">{{ data.results.length }}</strong> hasil untuk kata kunci
                  "<strong>{{ data.query }}</strong>":
                </div>

                @if (data.results.length === 0) {
                  <div class="py-8 text-center text-slate-500 text-sm">
                    Tidak ditemukan berita, pengumuman, atau program yang cocok. Coba kata kunci seperti "GSI", "OSN", "FIKSI", atau "SIMT".
                  </div>
                } @else {
                  <div class="space-y-2.5">
                    @for (res of data.results; track res.type + '-' + res.id) {
                      <button
                        type="button"
                        (click)="selectSearchResult.emit(res)"
                        class="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#e18a29] hover:bg-amber-50/40 transition-colors cursor-pointer"
                      >
                        <div class="text-xs font-bold text-[#e18a29]">{{ res.type }} · {{ res.subtitle }}</div>
                        <div class="text-sm font-bold text-slate-800 mt-0.5">{{ res.title }}</div>
                      </button>
                    }
                  </div>
                }
              }

              @case ('ult') {
                <h2 class="text-xl font-extrabold text-slate-900">Unit Layanan Terpadu Kemendikdasmen</h2>
                <p class="text-sm text-slate-700 leading-relaxed">
                  Layanan konsultasi, pengaduan, informasi ajang talenta, kurasi prestasi, dan verifikasi e-sertifikat Pusat Prestasi Nasional.
                </p>
                <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-sm text-slate-700">
                  <div><strong>Alamat Kantor:</strong> Jalan Gardu, Srengseng Sawah, Jagakarsa, Jakarta Selatan 12640</div>
                  <div class="tabular-nums"><strong>Telepon Layanan:</strong> 021-38810084</div>
                  <div><strong>Jam Operasional:</strong> Senin–Jumat, 08.00–16.00 WIB</div>
                </div>
                <a
                  href="https://ult.kemendikdasmen.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="puspres-cta-orange inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-bold text-white"
                >
                  <span>Kunjungi Portal ULT Resmi</span>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">open_in_new</mat-icon>
                </a>
              }
            }
          </div>
        </dialog>
      </div>
    }
  `,
})
export class DetailModalComponent {
  modal = input<ModalPayload | null>(null);
  closeModal = output<void>();
  selectSearchResult = output<SearchResult>();

  formatViews(views: number): string {
    return formatIndonesianViews(views);
  }
}
