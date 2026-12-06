import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  BERITA_LIST,
  BeritaItem,
  KABAR_PRESTASI_LIST,
  KATEGORI_AJANG,
  KategoriAjang,
  PengumumanItem,
  TESTIMONIAL_QUOTES,
} from '../data/puspresnas-data';
import {
  formatIndonesianViews,
  nextCarouselIndex,
  prevCarouselIndex,
} from '../data/puspresnas-logic';
import { KategoriOwlSvg } from './puspresnas-svg';

@Component({
  selector: 'app-news-announcements',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, KategoriOwlSvg],
  template: `
    <!-- Warm Cream Wave Section: Kategori Ajang Prestasi + Berita Prestasi -->
    <div class="relative bg-[#f7edd2] overflow-hidden pt-10 pb-14">
      <!-- Organic Diagonal Golden Wave on Right & Bottom -->
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        class="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,820 L0,820 Z"
          fill="#f7edd2"
        />
        <path
          d="M1440,340 C1260,360 1120,480 1140,660 C1155,770 1000,790 840,775 C560,748 320,810 0,770 L0,820 L1440,820 Z"
          fill="#e7d694"
        />
        <path
          d="M0,780 C360,720 680,825 1040,770 C1230,740 1350,750 1440,730 L1440,820 L0,820 Z"
          fill="#ffffff"
        />
      </svg>

      <!-- Kategori Ajang Prestasi -->
      <section class="relative z-10 max-w-[820px] mx-auto px-4 pb-12 text-center" aria-labelledby="heading-kategori">
        <div class="flex justify-center mb-8">
          <h2
            id="heading-kategori"
            class="puspres-pill-badge inline-block rounded-full px-8 py-2 text-[17px] font-bold text-white tracking-tight"
          >
            Kategori Ajang Prestasi
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[600px] mx-auto">
          @for (kat of kategoriList; track kat.id) {
            <button
              type="button"
              (click)="selectKategori.emit(kat)"
              class="bg-white rounded-2xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center cursor-pointer"
            >
              <app-kategori-owl-svg [kategori]="kat.id" />
              <span class="mt-2.5 text-[13.5px] font-bold text-[#e18a29]">
                {{ kat.title }}
              </span>
            </button>
          }
        </div>
      </section>

      <!-- Berita Prestasi -->
      <section
        id="berita-prestasi"
        class="relative z-10 max-w-[1020px] mx-auto px-4 pt-2 pb-4"
        aria-labelledby="heading-berita"
      >
        <div class="flex justify-center mb-8">
          <h2
            id="heading-berita"
            class="puspres-pill-badge inline-block rounded-full px-9 py-2 text-[17px] font-bold text-white tracking-tight"
          >
            Berita Prestasi
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <!-- Left Featured News Card -->
          @if (featuredBerita) {
            <article class="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  (click)="selectBerita.emit(featuredBerita)"
                  class="block w-full rounded-xl overflow-hidden aspect-[16/10] cursor-pointer"
                  [attr.aria-label]="'Baca berita ' + featuredBerita.title"
                >
                  <img
                    [src]="featuredBerita.imageUrl"
                    [alt]="featuredBerita.title"
                    referrerpolicy="no-referrer"
                    class="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>

                <div class="mt-3 text-[11.5px] font-bold text-[#e18a29]">
                  {{ featuredBerita.category }}
                </div>

                <h3 class="mt-1 text-[17.5px] font-extrabold text-slate-800 leading-snug">
                  <button
                    type="button"
                    (click)="selectBerita.emit(featuredBerita)"
                    class="text-left hover:text-[#d87b1e] transition-colors cursor-pointer"
                  >
                    {{ featuredBerita.title }}
                  </button>
                </h3>

                <div class="mt-2 flex items-center gap-2 text-[12px] text-slate-400 tabular-nums">
                  <span class="inline-flex items-center gap-1">
                    <mat-icon class="!text-[14px] !w-[14px] !h-[14px]" aria-hidden="true">calendar_today</mat-icon>
                    {{ featuredBerita.date }}
                  </span>
                  <span aria-hidden="true">|</span>
                  <span class="inline-flex items-center gap-1">
                    <mat-icon class="!text-[14px] !w-[14px] !h-[14px]" aria-hidden="true">visibility</mat-icon>
                    {{ formatViews(featuredBerita.views) }}
                  </span>
                </div>

                <p class="mt-2.5 text-[12.5px] text-slate-600 leading-relaxed">
                  {{ featuredBerita.excerpt }}
                </p>
              </div>

              <div class="mt-4">
                <button
                  type="button"
                  (click)="selectBerita.emit(featuredBerita)"
                  class="puspres-cta-orange inline-flex items-center gap-1 rounded-full px-5 py-1.5 text-[12px] font-bold text-white hover:brightness-105 transition-all cursor-pointer"
                >
                  <span>Selengkapnya</span>
                  <mat-icon class="!text-[15px] !w-[15px] !h-[15px]" aria-hidden="true">chevron_right</mat-icon>
                </button>
              </div>
            </article>
          }

          <!-- Right List of 5 Secondary News Items -->
          <div class="lg:col-span-6 flex flex-col justify-between gap-2.5">
            @for (item of secondaryBeritaList; track item.id) {
              <article class="bg-white rounded-xl p-2.5 shadow-xs hover:shadow-md transition-shadow flex items-center gap-3.5">
                <button
                  type="button"
                  (click)="selectBerita.emit(item)"
                  class="w-[116px] sm:w-[126px] h-[74px] rounded-lg overflow-hidden shrink-0 cursor-pointer"
                  [attr.aria-label]="'Buka artikel ' + item.title"
                >
                  <img
                    [src]="item.imageUrl"
                    [alt]="item.title"
                    referrerpolicy="no-referrer"
                    class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </button>
                <div class="min-w-0 flex-1">
                  <div class="text-[11px] font-bold text-[#e18a29]">{{ item.category }}</div>
                  <h4 class="mt-0.5 text-[12.5px] sm:text-[13px] font-bold text-slate-800 leading-snug line-clamp-2">
                    <button
                      type="button"
                      (click)="selectBerita.emit(item)"
                      class="text-left hover:text-[#d87b1e] transition-colors cursor-pointer"
                    >
                      {{ item.title }}
                    </button>
                  </h4>
                </div>
              </article>
            }
          </div>
        </div>

        <div class="flex justify-center mt-8">
          <button
            type="button"
            (click)="openAllBerita.emit()"
            class="puspres-cta-olive inline-flex items-center gap-1 rounded-full px-7 py-2 text-[13px] font-bold text-white hover:brightness-105 transition-all cursor-pointer"
          >
            <span>Berita lainnya</span>
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">chevron_right</mat-icon>
          </button>
        </div>
      </section>
    </div>

    <!-- Kabar Prestasi (Announcements Grid on Crisp White) -->
    <section class="bg-white py-12 px-4" aria-labelledby="heading-kabar">
      <div class="max-w-[940px] mx-auto">
        <div class="flex justify-center mb-8">
          <h2
            id="heading-kabar"
            class="puspres-pill-badge inline-block rounded-full px-9 py-2 text-[17px] font-bold text-white tracking-tight"
          >
            Kabar Prestasi
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          @for (item of pengumumanList; track item.id) {
            <button
              type="button"
              (click)="selectPengumuman.emit(item)"
              class="puspres-cyan-card rounded-xl p-3 sm:p-3.5 flex items-center gap-3.5 text-left text-white hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div class="bg-[#0e78a8]/65 rounded-lg px-2.5 py-2 min-w-[92px] text-center shrink-0 tabular-nums">
                <div class="text-[11.5px] font-extrabold whitespace-nowrap">{{ item.date }}</div>
                <div class="mt-0.5 flex items-center justify-center gap-1 text-[11px] text-white/90">
                  <mat-icon class="!text-[13px] !w-[13px] !h-[13px]" aria-hidden="true">visibility</mat-icon>
                  <span>{{ formatViews(item.views) }}</span>
                </div>
              </div>
              <h3 class="text-[13.5px] sm:text-[14px] font-bold leading-snug text-white line-clamp-2">
                {{ item.title }}
              </h3>
            </button>
          }
        </div>

        <div class="flex justify-center mt-8">
          <button
            type="button"
            (click)="openAllPengumuman.emit()"
            class="puspres-cta-olive inline-flex items-center gap-1 rounded-full px-7 py-2 text-[13px] font-bold text-white hover:brightness-105 transition-all cursor-pointer"
          >
            <span>Pengumuman Lainya</span>
            <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">chevron_right</mat-icon>
          </button>
        </div>
      </div>
    </section>

    <!-- Orange-Gold Testimonial Quote Banner Carousel -->
    <section class="bg-white py-6 px-4" aria-label="Kutipan Talenta Berprestasi">
      <div class="max-w-[940px] mx-auto puspres-quote-banner rounded-2xl px-8 sm:px-14 py-10 sm:py-12 text-center text-white relative">
        <button
          type="button"
          (click)="prevQuote()"
          aria-label="Kutipan sebelumnya"
          class="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">chevron_left</mat-icon>
        </button>

        <blockquote class="text-[17px] sm:text-[20px] font-semibold italic leading-relaxed max-w-2xl mx-auto">
          {{ currentQuote().quote }}
        </blockquote>

        <div class="w-16 h-[2px] bg-white/75 mx-auto my-4"></div>

        <div class="text-[15px] font-bold">{{ currentQuote().author }}</div>
        <div class="text-[12.5px] text-white/90 mt-0.5">{{ currentQuote().achievement }}</div>

        <button
          type="button"
          (click)="nextQuote()"
          aria-label="Kutipan berikutnya"
          class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">chevron_right</mat-icon>
        </button>
      </div>
    </section>
  `,
})
export class NewsAnnouncementsComponent implements OnInit, OnDestroy {
  kategoriList = KATEGORI_AJANG;
  featuredBerita = BERITA_LIST.find((b) => b.featured) ?? BERITA_LIST[0];
  secondaryBeritaList = BERITA_LIST.filter((b) => !b.featured);
  pengumumanList = KABAR_PRESTASI_LIST;
  quotes = TESTIMONIAL_QUOTES;

  activeQuote = signal(0);
  private quoteTimer: ReturnType<typeof setInterval> | null = null;

  selectKategori = output<KategoriAjang>();
  selectBerita = output<BeritaItem>();
  openAllBerita = output<void>();
  selectPengumuman = output<PengumumanItem>();
  openAllPengumuman = output<void>();

  currentQuote = () => this.quotes[this.activeQuote()];

  ngOnInit(): void {
    this.quoteTimer = setInterval(() => {
      this.activeQuote.update((i) => nextCarouselIndex(i, this.quotes.length));
    }, 8000);
  }

  ngOnDestroy(): void {
    if (this.quoteTimer) {
      clearInterval(this.quoteTimer);
    }
  }

  formatViews(views: number): string {
    return formatIndonesianViews(views);
  }

  prevQuote(): void {
    this.activeQuote.update((i) => prevCarouselIndex(i, this.quotes.length));
  }

  nextQuote(): void {
    this.activeQuote.update((i) => nextCarouselIndex(i, this.quotes.length));
  }
}
