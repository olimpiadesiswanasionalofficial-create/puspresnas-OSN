import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DetailModalComponent, ModalPayload } from './components/detail-modal';
import {
  ESertifikatModalComponent,
  ESertifikatModalMode,
} from './components/esertifikat-modal';
import { ESertifikatSectionComponent } from './components/esertifikat-section';
import { HeroSectionComponent } from './components/hero-section';
import { MediaFooterComponent } from './components/media-footer';
import { NavbarComponent } from './components/navbar';
import { NewsAnnouncementsComponent } from './components/news-announcements';
import { TalentSectionsComponent } from './components/talent-sections';
import { ESertifikatPublicRecord } from './data/esertifikat-data';
import {
  BERITA_LIST,
  BeritaItem,
  FEATURED_VIDEO,
  JENJANG_LIST,
  JenjangItem,
  KABAR_PRESTASI_LIST,
  KategoriAjang,
  MTN_PROGRAMS,
  MtnProgram,
  NavSubItem,
  PengumumanItem,
  POSTER_LIST,
  PosterItem,
  SINEMA_LIST,
  VideoItem,
} from './data/puspresnas-data';
import { SearchResult, searchSiteContent } from './data/puspresnas-logic';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    ESertifikatSectionComponent,
    TalentSectionsComponent,
    NewsAnnouncementsComponent,
    MediaFooterComponent,
    DetailModalComponent,
    ESertifikatModalComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  activeModal = signal<ModalPayload | null>(null);
  esertifikatModal = signal<ESertifikatModalMode>(null);

  scrollToSection(sectionId: string): void {
    if (typeof document === 'undefined') {
      return;
    }
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onSearchSubmitted(query: string): void {
    const results = searchSiteContent(
      query,
      BERITA_LIST,
      KABAR_PRESTASI_LIST,
      MTN_PROGRAMS,
      JENJANG_LIST,
      POSTER_LIST,
      SINEMA_LIST,
    );
    this.activeModal.set({ kind: 'search', query, results });
  }

  onSelectNavInfo(item: NavSubItem): void {
    if (item.id === 'e-sertifikat') {
      this.scrollToSection('esertifikat-portal');
      return;
    }
    this.activeModal.set({ kind: 'nav-info', item });
  }

  onRequestCertificateDownload(record: ESertifikatPublicRecord): void {
    this.esertifikatModal.set({ kind: 'validate', record });
  }

  onOpenCbtSync(): void {
    this.esertifikatModal.set({ kind: 'sync-cbt' });
  }

  onOpenFeaturedVideo(): void {
    this.activeModal.set({
      kind: 'video',
      title: FEATURED_VIDEO.title,
      description: FEATURED_VIDEO.description,
      youtubeUrl: FEATURED_VIDEO.youtubeUrl,
    });
  }

  onSelectJenjang(item: JenjangItem): void {
    this.activeModal.set({ kind: 'jenjang', item });
  }

  onSelectProgram(item: MtnProgram): void {
    this.activeModal.set({ kind: 'program', item });
  }

  onSelectKategori(item: KategoriAjang): void {
    this.activeModal.set({ kind: 'kategori', item });
  }

  onSelectBerita(item: BeritaItem): void {
    this.activeModal.set({ kind: 'berita', item });
  }

  onOpenAllBerita(): void {
    this.activeModal.set({ kind: 'all-berita', items: BERITA_LIST });
  }

  onSelectPengumuman(item: PengumumanItem): void {
    this.activeModal.set({ kind: 'pengumuman', item });
  }

  onOpenAllPengumuman(): void {
    this.activeModal.set({ kind: 'all-pengumuman', items: KABAR_PRESTASI_LIST });
  }

  onSelectPoster(item: PosterItem): void {
    this.activeModal.set({ kind: 'poster', item });
  }

  onOpenAllPosters(): void {
    this.activeModal.set({ kind: 'all-posters', items: POSTER_LIST });
  }

  onSelectVideo(item: VideoItem): void {
    this.activeModal.set({
      kind: 'video',
      title: item.title,
      description: item.description,
      youtubeUrl: item.youtubeUrl,
      duration: item.duration,
    });
  }

  onOpenAllVideos(): void {
    this.activeModal.set({ kind: 'all-videos', items: SINEMA_LIST });
  }

  onOpenUlt(): void {
    this.activeModal.set({ kind: 'ult' });
  }

  onSelectSearchResult(res: SearchResult): void {
    switch (res.type) {
      case 'Berita': {
        const found = BERITA_LIST.find((b) => b.id === res.id);
        if (found) this.activeModal.set({ kind: 'berita', item: found });
        break;
      }
      case 'Pengumuman': {
        const found = KABAR_PRESTASI_LIST.find((p) => p.id === res.id);
        if (found) this.activeModal.set({ kind: 'pengumuman', item: found });
        break;
      }
      case 'Program': {
        const found = MTN_PROGRAMS.find((m) => m.id === res.id);
        if (found) this.activeModal.set({ kind: 'program', item: found });
        break;
      }
      case 'Jenjang': {
        const found = JENJANG_LIST.find((j) => j.id === res.id);
        if (found) this.activeModal.set({ kind: 'jenjang', item: found });
        break;
      }
      case 'Poster': {
        const found = POSTER_LIST.find((p) => p.id === res.id);
        if (found) this.activeModal.set({ kind: 'poster', item: found });
        break;
      }
      case 'Video': {
        const found = SINEMA_LIST.find((v) => v.id === res.id);
        if (found) this.onSelectVideo(found);
        break;
      }
    }
  }
}
