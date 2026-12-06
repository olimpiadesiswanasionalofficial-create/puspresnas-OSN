import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_ESERTIFIKAT_RECORDS, SAMPLE_CBT_OSN_CSV } from './esertifikat-data';
import {
  buildCbtOsnConnectionConfig,
  escapeCsvCell,
  filterAndSortPublicRecords,
  formatCbtOsnCsvExport,
  maskEmail,
  maskNisn,
  mergeSyncedParticipants,
  paginateList,
  parseCbtOsnParticipants,
  toPublicRecord,
  verifyCertificateInput,
} from './esertifikat-logic';

test('maskNisn and maskEmail hide middle characters consistently', () => {
  assert.equal(maskNisn('0084512325'), '00******25');
  assert.equal(maskNisn('1234'), '1***');
  assert.equal(maskEmail('ahmad.fauzi@gmail.com'), 'ah*********@g****.com');
});

test('verifyCertificateInput matches exact NISN or case-insensitive email and rejects empty/wrong input', () => {
  const sample = INITIAL_ESERTIFIKAT_RECORDS[0];
  assert.equal(verifyCertificateInput(sample, ''), false);
  assert.equal(verifyCertificateInput(sample, '   '), false);
  assert.equal(verifyCertificateInput(sample, '0000000000'), false);
  assert.equal(verifyCertificateInput(sample, '0084512325'), true);
  assert.equal(verifyCertificateInput(sample, 'AHMAD.FAUZI@SISWA.KEMDIKDASMEN.ID'), true);
});

test('filterAndSortPublicRecords filters by dropdowns and keyword query and sorts ascending/descending', () => {
  const pub = INITIAL_ESERTIFIKAT_RECORDS.map(toPublicRecord);
  const osnSma = filterAndSortPublicRecords(
    pub,
    { jenjang: 'SMA', jenisEvent: 'OSN', sebagai: '', namaDokumen: '', query: '' },
    { column: 'namaLengkap', direction: 'asc' },
  );
  assert.equal(osnSma.length, 3);
  assert.equal(osnSma[0].namaLengkap, 'AHMAD FAUZI RAMADHAN');
  assert.equal(osnSma[2].namaLengkap, 'NABILA KHAIRUNNISA');

  const querySchool = filterAndSortPublicRecords(
    pub,
    { jenjang: '', jenisEvent: '', sebagai: '', namaDokumen: '', query: 'SMKN 2 SURAKARTA' },
    { column: 'index', direction: 'asc' },
  );
  assert.equal(querySchool.length, 1);
  assert.equal(querySchool[0].namaLengkap, 'BAGAS ADITYA PRATAMA');
});

test('paginateList slices records cleanly and clamps out-of-range page numbers', () => {
  const arr = [1, 2, 3, 4, 5, 6, 7];
  const p1 = paginateList(arr, 1, 5);
  assert.deepEqual(p1.items, [1, 2, 3, 4, 5]);
  assert.equal(p1.totalPages, 2);
  assert.equal(p1.startIdx, 1);
  assert.equal(p1.endIdx, 5);

  const p2 = paginateList(arr, 99, 5);
  assert.deepEqual(p2.items, [6, 7]);
  assert.equal(p2.currentPage, 2);
});

test('parseCbtOsnParticipants parses CSV and JSON payloads and mergeSyncedParticipants upserts without duplicates', () => {
  const fromCsv = parseCbtOsnParticipants(SAMPLE_CBT_OSN_CSV);
  assert.equal(fromCsv.length, 3);
  assert.equal(fromCsv[0].namaLengkap, 'SITI NURHALIZA PUTRI');
  assert.equal(fromCsv[0].nisn, '0089123401');
  assert.equal(fromCsv[0].jenjang, 'SMA');
  assert.equal(fromCsv[0].bidang, 'Kimia');

  const fromJson = parseCbtOsnParticipants({
    participants: [
      {
        nama: 'Budi Santoso',
        no_peserta: '0084512325',
        email: 'budi.santoso@sman1.sch.id',
        asal_sekolah: 'SMAN 1 SEMARANG',
        jenjang: 'SMA',
        mata_lomba: 'Astronomi',
        peringkat: 'Medali Emas',
        nama_dokumen: 'OSN TINGKAT KABUPATEN/KOTA SMA 2026',
      },
    ],
  });
  assert.equal(fromJson.length, 1);
  assert.equal(fromJson[0].sebagai, 'Medali Emas');

  const merged = mergeSyncedParticipants(INITIAL_ESERTIFIKAT_RECORDS, fromCsv);
  assert.equal(merged.length, INITIAL_ESERTIFIKAT_RECORDS.length + 3);
  // Synced items appear first
  assert.equal(merged[0].namaLengkap, 'SITI NURHALIZA PUTRI');

  // Re-syncing same CSV does not duplicate entries
  const mergedAgain = mergeSyncedParticipants(merged, fromCsv);
  assert.equal(mergedAgain.length, merged.length);
});

test('escapeCsvCell neutralizes spreadsheet formulas and formatCbtOsnCsvExport formats participant rows', () => {
  assert.equal(escapeCsvCell('=CMD()'), "'=CMD()");
  assert.equal(escapeCsvCell('+1234'), "'+1234");
  assert.equal(escapeCsvCell('SMAN 1, Jakarta'), '"SMAN 1, Jakarta"');

  const csv = formatCbtOsnCsvExport([INITIAL_ESERTIFIKAT_RECORDS[0]]);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes('nama_lengkap'));
  assert.ok(lines[1].includes('AHMAD FAUZI RAMADHAN'));
});

test('buildCbtOsnConnectionConfig resolves URLs and token flag without exposing secret value', () => {
  const cfg = buildCbtOsnConnectionConfig(
    { syncToken: 'secret-value' },
    'https://ais-pre-example.run.app/',
  );
  assert.equal(cfg.appUrl, 'https://ais-pre-example.run.app');
  assert.equal(cfg.webhookUrl, 'https://ais-pre-example.run.app/api/cbt-osn/sync');
  assert.equal(cfg.exportUrl, 'https://ais-pre-example.run.app/api/cbt-osn/export');
  assert.equal(cfg.tokenConfigured, true);
  assert.equal(cfg.remoteExportConfigured, false);
});

