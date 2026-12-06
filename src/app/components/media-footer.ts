import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  POSTER_LIST,
  PosterItem,
  SOCIAL_LINKS,
} from '../data/puspresnas-data';
import { KemendikdasmenMonoLogoSvg } from './puspresnas-svg';

@Component({
  selector: 'app-media-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, KemendikdasmenMonoLogoSvg],
  template: `
    <!-- Poster Prestasi -->
    <section class="relative bg-white py-14 px-4 overflow-hidden" aria-labelledby="heading-poster">
      <!-- Subtle sky wave accent on bottom right -->
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        class="absolute bottom-0 left-0 w-full h-36 pointer-events-none z-0 opacity-60"
        aria-hidden="true"
      >
        <path
          d="M0,180 C360,220 720,110 1080,160 C1260,185 1380,150 1440,120 L1440,240 L0,240 Z"
          fill="#eef5fa"
        />
      </svg>

      <div class="relative z-10 max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-4 space-y-2.5">
          <h2 id="heading-poster" class="text-[20px] font-extrabold text-slate-800">
            Poster Prestasi
          </h2>
          <p class="text-[13px] text-slate-500 leading-relaxed max-w-[230px]">
            Visualisasi ide dalam bentuk gambar oleh #sobatprestasi
          </p>
          <button
            type="button"
            (click)="openAllPosters.emit()"
            class="text-[13px] font-bold text-[#95a41e] hover:underline cursor-pointer inline-block pt-1"
          >
            Lihat lainnya
          </button>
        </div>

        @for (poster of posters; track poster.id) {
          <div class="md:col-span-4">
            <button
              type="button"
              (click)="selectPoster.emit(poster)"
              class="w-full bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:-translate-y-1 transition-transform text-center cursor-pointer block"
            >
              <div class="aspect-[3/4] w-full overflow-hidden bg-amber-50">
                <img
                  [src]="poster.imageUrl"
                  [alt]="poster.title"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div class="px-4 py-3.5">
                <h3 class="text-[13.5px] font-extrabold text-slate-800 line-clamp-1">
                  {{ poster.title }}
                </h3>
                <p class="text-[11.5px] text-slate-400 mt-0.5">
                  {{ poster.author }}
                </p>
              </div>
            </button>
          </div>
        }
      </div>
    </section>

    <!-- Tautan Terkait (Kemendikdasmen) -->
    <section class="bg-[#f3f7fa] pt-10 pb-10 px-4" aria-label="Tautan Terkait">
      <div class="max-w-[980px] mx-auto">
        <div class="max-w-[320px] mx-auto">
          <a
            href="https://kemendikdasmen.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow p-6 flex flex-col items-center justify-center text-center gap-3"
          >
            <div class="w-16 h-16 flex items-center justify-center">
              <img
                src="/src/assets/logos/tut-wuri-handayani.svg"
                alt="Logo Kementerian Pendidikan Dasar dan Menengah"
                referrerpolicy="no-referrer"
                class="w-16 h-16 object-contain"
              />
            </div>
            <span class="text-[12.5px] font-semibold text-slate-700">
              Kementerian Pendidikan Dasar dan Menengah
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- Ikuti Kami di Media Sosial -->
    <section class="bg-white py-10 px-4 text-center">
      <h2 class="text-[15.5px] font-bold text-slate-800 mb-5">
        Ikuti Kami di Media Sosial:
      </h2>
      <ul class="flex items-center justify-center gap-3.5 list-none m-0 p-0">
        @for (soc of socialLinks; track soc.id) {
          <li>
            <a
              [href]="soc.url"
              target="_blank"
              rel="noopener noreferrer"
              [attr.aria-label]="soc.name + ' Pusat Prestasi Nasional'"
              [class]="getSocialClass(soc.id)"
            >
              @switch (soc.id) {
                @case ('instagram') {
                  <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                  </svg>
                }
                @case ('youtube') {
                  <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/>
                  </svg>
                }
                @case ('x') {
                  <span class="font-bold text-sm leading-none">𝕏</span>
                }
                @case ('tiktok') {
                  <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/>
                  </svg>
                }
                @case ('facebook') {
                  <svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/>
                  </svg>
                }
              }
            </a>
          </li>
        }
      </ul>
    </section>

    <!-- Wavy Golden-Orange Footer -->
    <footer id="kontak-footer" class="relative bg-white pt-10">
      <div class="relative puspres-footer-gradient text-white pt-16 pb-12 overflow-hidden">
        <!-- Top Organic White Wave -->
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          class="absolute top-0 left-0 w-full h-14 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,36 C1220,76 980,82 720,42 C460,2 220,16 0,58 Z"
            fill="#ffffff"
          />
        </svg>

        <div class="max-w-[980px] mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
          <!-- Left Identity -->
          <div class="md:col-span-6 space-y-3">
            <app-kemendikdasmen-mono-logo-svg />

            <h3 class="text-[15px] font-bold pt-2">Pusat Prestasi Nasional</h3>
            <p class="text-[12.5px] text-white/90 max-w-xs leading-relaxed">
              Sekretariat Jenderal Kementerian Pendidikan Dasar dan Menengah
            </p>
          </div>

          <!-- Right Kontak Kami -->
          <div class="md:col-span-6 space-y-3">
            <h3 class="text-[18px] font-bold">Kontak Kami</h3>
            <div class="flex items-start gap-2.5 text-[12.5px] text-white/95">
              <mat-icon class="!text-[17px] !w-[17px] !h-[17px] mt-0.5 shrink-0" aria-hidden="true">location_on</mat-icon>
              <p class="leading-relaxed m-0">
                Jalan Gardu, Srengseng Sawah, Jagakarsa Jakarta Selatan, 12640
              </p>
            </div>
            <div class="flex items-center gap-2.5 text-[12.5px] text-white/95 tabular-nums">
              <mat-icon class="!text-[17px] !w-[17px] !h-[17px] shrink-0" aria-hidden="true">call</mat-icon>
              <p class="m-0">021-38810084</p>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- Floating ULT Owl Button -->
    <button
      type="button"
      (click)="openUlt.emit()"
      aria-label="Unit Layanan Terpadu (ULT)"
      title="Unit Layanan Terpadu Kemendikdasmen"
      class="fixed bottom-5 right-5 z-40 w-[60px] h-[60px] rounded-full bg-white shadow-lg border border-amber-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer p-1.5"
    >
      <img
        src="/src/assets/logos/burhan-headset.png"
        alt="ULT"
        referrerpolicy="no-referrer"
        class="w-full h-full object-contain"
      />
    </button>
  `,
})
export class MediaFooterComponent {
  posters = POSTER_LIST;
  socialLinks = SOCIAL_LINKS;

  selectPoster = output<PosterItem>();
  openAllPosters = output<void>();
  openUlt = output<void>();

  getSocialClass(id: string): string {
    const base =
      'w-9 h-9 rounded-full text-white flex items-center justify-center shadow-xs hover:scale-110 transition-transform';
    switch (id) {
      case 'instagram':
        return `${base} bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]`;
      case 'youtube':
        return `${base} bg-[#ff0000]`;
      case 'x':
        return `${base} bg-[#0f172a]`;
      case 'tiktok':
        return `${base} bg-[#111827]`;
      case 'facebook':
        return `${base} bg-[#1877f2]`;
      default:
        return `${base} bg-slate-700`;
    }
  }
}
