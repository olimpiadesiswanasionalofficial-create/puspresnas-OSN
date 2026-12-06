import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  FEATURED_VIDEO,
  JENJANG_LIST,
  JenjangItem,
  MTN_PROGRAMS,
  MtnProgram,
} from '../data/puspresnas-data';
import { clampWindowOffset } from '../data/puspresnas-logic';
import { MtnBadgeSvg } from './puspresnas-svg';

@Component({
  selector: 'app-talent-sections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, MtnBadgeSvg],
  template: `
    <div class="bg-[#eef7fc] pb-14">
      <!-- Video Terkini -->
      <section class="max-w-[1040px] mx-auto px-4 pt-6 pb-12 text-center" aria-label="Video Terkini">

        <button
          type="button"
          (click)="openFeaturedVideo.emit()"
          class="group relative block w-full max-w-[650px] mx-auto rounded-2xl overflow-hidden shadow-md bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d87b1e]"
          [attr.aria-label]="'Putar video ' + featuredVideo.title"
        >
          <div class="relative aspect-video w-full overflow-hidden">
            <img
              [src]="featuredVideo.imageUrl"
              [alt]="featuredVideo.title"
              referrerpolicy="no-referrer"
              class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <!-- Official Siniar Prestasi Banner Overlay -->
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b4f8a]/95 via-[#0e6cb8]/80 to-transparent pt-8 pb-3 px-4 text-center">
              <div class="inline-block bg-[#f59e0b] text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1">
                #SiniarPrestasi · Episode 13
              </div>
              <div class="text-white font-extrabold text-sm sm:text-base tracking-wide uppercase">
                TALENTA MUDA BICARA
              </div>
              <div class="text-amber-200 text-[11px] font-semibold tracking-wider uppercase">
                PRESTASI, INSPIRASI, DAN MASA DEPAN INDONESIA
              </div>
            </div>

            <!-- YouTube Red Play Overlay -->
            <div class="absolute inset-0 flex items-center justify-center">
              <span class="w-16 h-11 rounded-xl bg-[#ff0000]/95 group-hover:bg-[#ff0000] group-hover:scale-110 transition-all flex items-center justify-center shadow-lg">
                <mat-icon class="!text-white !text-[32px] !w-[32px] !h-[32px]">play_arrow</mat-icon>
              </span>
            </div>
          </div>
        </button>

        <h3 class="mt-4 text-[14.5px] sm:text-[15.5px] font-bold text-[#e18a29] max-w-[650px] mx-auto leading-snug">
          {{ featuredVideo.title }}
        </h3>
      </section>

      <!-- Ajang Talenta -->
      <section class="max-w-[920px] mx-auto px-4 pt-4 pb-12 text-center" aria-labelledby="heading-ajang-talenta">
        <div class="flex justify-center mb-8">
          <h2
            id="heading-ajang-talenta"
            class="puspres-pill-badge inline-block rounded-full px-10 py-2 text-[17px] font-bold text-white tracking-tight"
          >
            Ajang Talenta
          </h2>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          @for (jenjang of jenjangList; track jenjang.id) {
            <button
              type="button"
              (click)="selectJenjang.emit(jenjang)"
              [style.background-color]="jenjang.bgColor"
              [attr.aria-label]="'Ajang Talenta jenjang ' + jenjang.label"
              class="group rounded-t-full rounded-b-2xl pt-3 pb-5 px-3 flex flex-col items-center justify-between text-white shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-200 cursor-pointer"
            >
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white/95 bg-white shadow-xs group-hover:scale-105 transition-transform flex items-center justify-center">
                <img
                  [src]="'/src/assets/logos/jenjang-' + jenjang.id + '.svg'"
                  [alt]="'Ikon ' + jenjang.label"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-contain"
                />
              </div>
              <span class="mt-4 text-[20px] font-extrabold tracking-wide uppercase">
                {{ jenjang.label }}
              </span>
            </button>
          }
        </div>
      </section>

      <!-- Manajemen Talenta Nasional -->
      <section class="max-w-[1040px] mx-auto px-4 pt-4 pb-10" aria-labelledby="heading-mtn">
        <div class="flex justify-center mb-8">
          <h2
            id="heading-mtn"
            class="puspres-pill-badge inline-block rounded-full px-8 py-2 text-[17px] font-bold text-white tracking-tight text-center"
          >
            Manajemen Talenta Nasional
          </h2>
        </div>

        <div class="relative flex items-center gap-2 sm:gap-4">
          <!-- Left Arrow -->
          <button
            type="button"
            (click)="prevMtn()"
            [disabled]="mtnOffset() === 0"
            aria-label="Program MTN sebelumnya"
            class="w-9 h-9 rounded-full bg-white/90 text-[#1095cf] shadow-sm border border-sky-100 flex items-center justify-center shrink-0 hover:bg-white disabled:opacity-35 transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">chevron_left</mat-icon>
          </button>

          <!-- 3-Card Window -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 flex-1">
            @for (program of visibleMtnPrograms(); track program.id) {
              <article
                class="puspres-cyan-card rounded-2xl p-5 sm:p-6 text-white min-h-[190px] flex flex-col justify-between relative overflow-hidden"
              >
                <div class="text-center relative z-10">
                  <h3 class="text-[18px] font-extrabold tracking-tight leading-snug">
                    {{ program.title }}
                  </h3>
                  <p class="text-[12.5px] text-white/90 mt-1">
                    {{ program.subtitle }}
                  </p>
                </div>

                <div class="flex items-end justify-between mt-5 relative z-10">
                  <div class="-ml-2 -mb-2 opacity-95">
                    <app-mtn-badge-svg [iconType]="program.iconType" />
                  </div>
                  <button
                    type="button"
                    (click)="selectProgram.emit(program)"
                    class="puspres-cta-orange rounded-full px-5 py-1.5 text-[12px] font-bold text-white hover:brightness-105 transition-all cursor-pointer shrink-0"
                  >
                    Kunjungi
                  </button>
                </div>
              </article>
            }
          </div>

          <!-- Right Arrow -->
          <button
            type="button"
            (click)="nextMtn()"
            [disabled]="mtnOffset() >= maxMtnOffset"
            aria-label="Program MTN berikutnya"
            class="w-9 h-9 rounded-full bg-white/90 text-[#1095cf] shadow-sm border border-sky-100 flex items-center justify-center shrink-0 hover:bg-white disabled:opacity-35 transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">chevron_right</mat-icon>
          </button>
        </div>

        <!-- 2026 Banner Pill -->
        <div class="flex justify-center mt-10">
          <div class="puspres-pill-badge rounded-full px-9 py-3 text-center text-white font-bold text-[15px] leading-snug max-w-[380px]">
            Tunggu Ajang Prestasi terdekat Kami di 2026 ya Sobat
          </div>
        </div>
      </section>
    </div>
  `,
})
export class TalentSectionsComponent {
  featuredVideo = FEATURED_VIDEO;
  jenjangList = JENJANG_LIST;
  mtnPrograms = MTN_PROGRAMS;

  mtnOffset = signal(0);
  visibleCount = 3;
  maxMtnOffset = Math.max(0, this.mtnPrograms.length - this.visibleCount);

  visibleMtnPrograms = computed(() =>
    this.mtnPrograms.slice(this.mtnOffset(), this.mtnOffset() + this.visibleCount)
  );

  openFeaturedVideo = output<void>();
  selectJenjang = output<JenjangItem>();
  selectProgram = output<MtnProgram>();

  prevMtn(): void {
    this.mtnOffset.update((curr) =>
      clampWindowOffset(curr - 1, this.mtnPrograms.length, this.visibleCount)
    );
  }

  nextMtn(): void {
    this.mtnOffset.update((curr) =>
      clampWindowOffset(curr + 1, this.mtnPrograms.length, this.visibleCount)
    );
  }
}
