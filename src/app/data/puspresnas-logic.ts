import {
  BeritaItem,
  JenjangItem,
  MtnProgram,
  PengumumanItem,
  PosterItem,
  VideoItem,
} from './puspresnas-data';

export interface SearchResult {
  type: 'Berita' | 'Pengumuman' | 'Program' | 'Jenjang' | 'Poster' | 'Video';
  id: string;
  title: string;
  subtitle: string;
}

export function nextCarouselIndex(current: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (current + 1) % total;
}

export function prevCarouselIndex(current: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (current - 1 + total) % total;
}

export function clampWindowOffset(offset: number, totalItems: number, visibleCount: number): number {
  const maxOffset = Math.max(0, totalItems - visibleCount);
  if (offset < 0) {
    return 0;
  }
  if (offset > maxOffset) {
    return maxOffset;
  }
  return offset;
}

export function formatIndonesianViews(views: number): string {
  const safe = Math.max(0, Math.floor(views));
  return safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function searchSiteContent(
  rawQuery: string,
  berita: BeritaItem[],
  pengumuman: PengumumanItem[],
  programs: MtnProgram[],
  jenjangs: JenjangItem[],
  posters: PosterItem[] = [],
  videos: VideoItem[] = [],
): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const results: SearchResult[] = [];

  for (const item of berita) {
    if (
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    ) {
      results.push({
        type: 'Berita',
        id: item.id,
        title: item.title,
        subtitle: `${item.date} · ${item.category}`,
      });
    }
  }

  for (const item of pengumuman) {
    if (
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.jenjang.toLowerCase().includes(query)
    ) {
      results.push({
        type: 'Pengumuman',
        id: item.id,
        title: item.title,
        subtitle: `${item.date} · Jenjang ${item.jenjang}`,
      });
    }
  }

  for (const item of programs) {
    if (
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query)
    ) {
      results.push({
        type: 'Program',
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
      });
    }
  }

  for (const item of jenjangs) {
    const matchesComp = item.competitions.some(
      (c) => c.code.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)
    );
    if (
      item.label.toLowerCase().includes(query) ||
      item.fullName.toLowerCase().includes(query) ||
      matchesComp
    ) {
      results.push({
        type: 'Jenjang',
        id: item.id,
        title: `Ajang Talenta ${item.label}`,
        subtitle: item.fullName,
      });
    }
  }

  for (const item of posters) {
    if (item.title.toLowerCase().includes(query) || item.author.toLowerCase().includes(query)) {
      results.push({
        type: 'Poster',
        id: item.id,
        title: item.title,
        subtitle: item.author,
      });
    }
  }

  for (const item of videos) {
    if (item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)) {
      results.push({
        type: 'Video',
        id: item.id,
        title: item.title,
        subtitle: `${item.category} · ${item.duration}`,
      });
    }
  }

  return results;
}
