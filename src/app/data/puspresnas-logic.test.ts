import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BERITA_LIST,
  JENJANG_LIST,
  KABAR_PRESTASI_LIST,
  MTN_PROGRAMS,
  POSTER_LIST,
  SINEMA_LIST,
} from './puspresnas-data';
import {
  clampWindowOffset,
  formatIndonesianViews,
  nextCarouselIndex,
  prevCarouselIndex,
  searchSiteContent,
} from './puspresnas-logic';

test('nextCarouselIndex wraps around forward and handles zero total', () => {
  assert.equal(nextCarouselIndex(0, 5), 1);
  assert.equal(nextCarouselIndex(4, 5), 0);
  assert.equal(nextCarouselIndex(0, 0), 0);
});

test('prevCarouselIndex wraps around backward', () => {
  assert.equal(prevCarouselIndex(0, 5), 4);
  assert.equal(prevCarouselIndex(2, 5), 1);
  assert.equal(prevCarouselIndex(0, 0), 0);
});

test('clampWindowOffset bounds MTN sliding carousel within available range', () => {
  assert.equal(clampWindowOffset(-2, 6, 3), 0);
  assert.equal(clampWindowOffset(2, 6, 3), 2);
  assert.equal(clampWindowOffset(5, 6, 3), 3);
  assert.equal(clampWindowOffset(1, 2, 3), 0);
});

test('formatIndonesianViews formats thousand separators with dots', () => {
  assert.equal(formatIndonesianViews(108), '108');
  assert.equal(formatIndonesianViews(1051), '1.051');
  assert.equal(formatIndonesianViews(3578), '3.578');
  assert.equal(formatIndonesianViews(-5), '0');
});

test('searchSiteContent finds matching berita, pengumuman, and jenjang competitions', () => {
  const gsiResults = searchSiteContent(
    'GSI',
    BERITA_LIST,
    KABAR_PRESTASI_LIST,
    MTN_PROGRAMS,
    JENJANG_LIST,
    POSTER_LIST,
    SINEMA_LIST,
  );
  assert.ok(gsiResults.length >= 4);
  assert.ok(gsiResults.some((r) => r.type === 'Berita'));
  assert.ok(gsiResults.some((r) => r.type === 'Pengumuman'));
  assert.ok(gsiResults.some((r) => r.type === 'Jenjang'));

  const emptyResults = searchSiteContent(
    '   ',
    BERITA_LIST,
    KABAR_PRESTASI_LIST,
    MTN_PROGRAMS,
    JENJANG_LIST,
  );
  assert.equal(emptyResults.length, 0);
});
