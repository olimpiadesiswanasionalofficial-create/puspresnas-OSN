import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { NAV_ITEMS, NavSubItem } from '../data/puspresnas-data';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatIconModule],
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <header class="puspres-header-gradient relative z-40 w-full text-white">
      <div class="max-w-[1200px] mx-auto px-4 lg:px-6 h-[68px] flex items-center justify-between gap-4">
        <!-- Brand Logo -->
        <a
          href="#top"
          (click)="onHomeClick($event)"
          aria-label="Beranda Pusat Prestasi Nasional"
          class="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded-lg px-1 py-0.5"
        >
          <mat-icon class="!text-[20px] !w-[20px] !h-[20px] text-white shrink-0" aria-hidden="true">home</mat-icon>
          <span class="w-[126px] h-[36px] overflow-hidden inline-flex items-center justify-center shrink-0">
            <img
              src="/assets/aistudio/image_0eb0be7f.png"
              alt="Logo Puspresnas - Pusat Prestasi Nasional"
              width="447"
              height="447"
              class="w-[138px] h-[138px] max-w-none object-contain puspres-mono-white-from-light block"
            />
          </span>
        </a>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center gap-5" aria-label="Navigasi Utama">
          <ul class="flex items-center gap-5 list-none m-0 p-0">
            @for (item of navItems; track item.id) {
              <li class="relative">
                @if (item.actionType === 'dropdown') {
                  <button
                    type="button"
                    (click)="toggleDropdown(item.id, $event)"
                    [attr.aria-expanded]="openDropdown() === item.id"
                    class="flex items-center gap-1 text-[13.5px] font-medium text-white/95 hover:text-white transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
                  >
                    <span>{{ item.label }}</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">arrow_drop_down</mat-icon>
                  </button>

                  @if (openDropdown() === item.id && item.subItems) {
                    <div
                      class="absolute left-0 top-full mt-1 w-60 bg-white rounded-xl shadow-lg border border-amber-100 py-2 text-slate-700 z-50"
                      role="menu"
                    >
                      @for (sub of item.subItems; track sub.id) {
                        <button
                          type="button"
                          role="menuitem"
                          (click)="handleSubItemClick(sub)"
                          class="w-full text-left px-4 py-2 text-[13px] font-medium hover:bg-amber-50 hover:text-[#d87b1e] transition-colors cursor-pointer block"
                        >
                          {{ sub.label }}
                        </button>
                      }
                    </div>
                  }
                } @else {
                  <button
                    type="button"
                    (click)="handleSectionScroll(item.targetSection)"
                    class="text-[13.5px] font-medium text-white/95 hover:text-white transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
                  >
                    {{ item.label }}
                  </button>
                }
              </li>
            }
          </ul>

          <!-- Search Input Pill -->
          <form (submit)="submitSearch($event)" class="relative flex items-center shrink-0">
            <label for="header-search" class="sr-only">Cari kata kunci</label>
            <input
              id="header-search"
              type="text"
              [formControl]="searchControl"
              placeholder="Cari kata kunci..."
              class="w-[215px] h-[34px] rounded-full bg-white text-slate-700 placeholder:text-slate-400 pl-4 pr-10 text-[13px] focus:outline-none focus:ring-2 focus:ring-amber-200 shadow-xs"
            />
            <button
              type="submit"
              aria-label="Cari"
              class="absolute right-1.5 w-7 h-7 rounded-full flex items-center justify-center text-[#d87b1e] hover:bg-amber-50 transition-colors cursor-pointer"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">search</mat-icon>
            </button>
          </form>
        </nav>

        <!-- Mobile Menu Button -->
        <button
          type="button"
          (click)="mobileOpen.set(!mobileOpen())"
          [attr.aria-expanded]="mobileOpen()"
          aria-label="Buka menu navigasi"
          class="lg:hidden p-2 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer"
        >
          <mat-icon>{{ mobileOpen() ? 'close' : 'menu' }}</mat-icon>
        </button>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <div class="lg:hidden bg-white text-slate-800 border-t border-amber-200 px-4 py-4 shadow-lg">
          <form (submit)="submitSearch($event)" class="relative flex items-center mb-3">
            <label for="mobile-search" class="sr-only">Cari kata kunci</label>
            <input
              id="mobile-search"
              type="text"
              [formControl]="searchControl"
              placeholder="Cari kata kunci..."
              class="w-full h-10 rounded-full bg-slate-100 text-slate-800 pl-4 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-[#d87b1e]"
            />
            <button
              type="submit"
              aria-label="Cari di seluler"
              class="absolute right-2 w-8 h-8 rounded-full flex items-center justify-center text-[#d87b1e] cursor-pointer"
            >
              <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">search</mat-icon>
            </button>
          </form>

          <ul class="space-y-1 list-none m-0 p-0">
            @for (item of navItems; track item.id) {
              <li>
                @if (item.actionType === 'dropdown' && item.subItems) {
                  <div class="py-1">
                    <div class="font-semibold text-sm text-[#d87b1e] px-2 py-1">{{ item.label }}</div>
                    <div class="pl-4 space-y-1">
                      @for (sub of item.subItems; track sub.id) {
                        <button
                          type="button"
                          (click)="handleSubItemClick(sub); mobileOpen.set(false)"
                          class="w-full text-left px-2 py-1.5 text-sm text-slate-600 hover:text-[#d87b1e] cursor-pointer block"
                        >
                          {{ sub.label }}
                        </button>
                      }
                    </div>
                  </div>
                } @else {
                  <button
                    type="button"
                    (click)="handleSectionScroll(item.targetSection); mobileOpen.set(false)"
                    class="w-full text-left font-semibold text-sm px-2 py-2 text-slate-700 hover:text-[#d87b1e] cursor-pointer"
                  >
                    {{ item.label }}
                  </button>
                }
              </li>
            }
          </ul>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  navItems = NAV_ITEMS;
  openDropdown = signal<string | null>(null);
  mobileOpen = signal(false);
  searchControl = new FormControl('', { nonNullable: true });

  selectNavInfo = output<NavSubItem>();
  searchSubmitted = output<string>();
  scrollToSection = output<string>();

  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (!target?.closest('nav')) {
      this.openDropdown.set(null);
    }
  }

  toggleDropdown(id: string, event: Event): void {
    event.stopPropagation();
    this.openDropdown.update((curr) => (curr === id ? null : id));
  }

  handleSubItemClick(sub: NavSubItem): void {
    this.openDropdown.set(null);
    this.selectNavInfo.emit(sub);
  }

  handleSectionScroll(sectionId?: string): void {
    if (sectionId) {
      this.scrollToSection.emit(sectionId);
    }
  }

  onHomeClick(event: Event): void {
    event.preventDefault();
    this.scrollToSection.emit('top');
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    const val = this.searchControl.value.trim();
    if (val) {
      this.searchSubmitted.emit(val);
      this.mobileOpen.set(false);
    }
  }
}
