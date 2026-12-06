import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal } from '@angular/core';
import { HERO_SLIDES } from '../data/puspresnas-data';
import { nextCarouselIndex } from '../data/puspresnas-logic';

@Component({
  selector: 'app-hero-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <section
      id="top"
      class="puspres-header-gradient relative w-full overflow-hidden pt-4 pb-0"
      aria-label="Sorotan Utama Pusat Prestasi Nasional"
    >
      <!-- Organic White Wave Background spanning Left -> Bottom -->
      <div class="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-6 min-h-[340px] md:min-h-[375px] flex flex-col md:flex-row items-center justify-between pt-4 pb-10">
        <!-- Left Column: Hero Slide Quote & Pagination Dots -->
        <div class="w-full md:w-[46%] relative z-20 pt-6 md:pt-10 md:pl-8">
          @if (currentSlide().badgeText) {
            <p class="text-[12px] font-bold uppercase tracking-wider text-[#c26d18] mb-2">
              {{ currentSlide().badgeText }}
            </p>
          }

          <h1 class="text-[24px] md:text-[29px] leading-[1.32] font-semibold italic text-[#e18a29] transition-opacity duration-300 max-w-lg">
            {{ currentSlide().quote }}
          </h1>

          @if (currentSlide().subtitle) {
            <p class="mt-2.5 text-[14px] text-slate-600 max-w-md leading-relaxed">
              {{ currentSlide().subtitle }}
            </p>
          }

          <!-- Carousel Pagination Dots -->
          <div class="flex items-center gap-2.5 mt-8 md:mt-10 pl-4" role="tablist" aria-label="Slide Beranda">
            @for (slide of slides; track slide.id; let i = $index) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeSlide() === i"
                [attr.aria-label]="'Slide ' + (i + 1)"
                (click)="selectSlide(i)"
                [class]="activeSlide() === i
                  ? 'w-2.5 h-2.5 rounded-full bg-[#e18a29] scale-110 transition-all cursor-pointer'
                  : 'w-2.5 h-2.5 rounded-full bg-[#f3d1aa] hover:bg-[#e8b47c] transition-all cursor-pointer'"
              ></button>
            }
          </div>
        </div>

        <!-- Right Column: Puspresnas Boat Mascot sitting on the wave -->
        <div class="w-[320px] sm:w-[390px] md:w-[450px] relative z-20 mt-2 md:mt-0 md:mr-8 lg:mr-12 shrink-0">
          <img
            src="/src/assets/logos/slider.png"
            alt="Maskot Perahu Pusat Prestasi Nasional"
            referrerpolicy="no-referrer"
            class="w-full h-auto object-contain drop-shadow-md select-none"
          />
        </div>
      </div>

      <!-- Sweeping White Organic Wave SVG Layer -->
      <svg
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        class="absolute inset-0 w-full h-[calc(100%+2px)] pointer-events-none z-0"
        aria-hidden="true"
      >
        <path
          d="M0,24 C180,8 340,78 520,56 C700,34 800,158 920,224 C1040,290 1240,270 1440,256 L1440,384 L0,384 Z"
          fill="#ffffff"
        />
        <path
          d="M0,334 C240,298 440,352 720,318 C980,284 1200,328 1440,298 L1440,384 L0,384 Z"
          fill="#eef7fc"
        />
      </svg>
    </section>
  `,
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  slides = HERO_SLIDES;
  activeSlide = signal(0);
  private timer: ReturnType<typeof setInterval> | null = null;

  currentSlide = () => this.slides[this.activeSlide()];

  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.activeSlide.update((idx) => nextCarouselIndex(idx, this.slides.length));
    }, 6500);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  selectSlide(index: number): void {
    this.activeSlide.set(index);
  }
}
