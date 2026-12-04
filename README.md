# Takar — CASC local prototype

Hitung HPP, margin, kebutuhan modal dan kapasitas dalam satu quotation.

**Mitra:** ORDER FEASIBILITY / MITRA 16. **Output:** Quotation & feasibility summary. Data sintetis; bukan sistem produksi.

## Menjalankan
Node.js 22 (diuji pada 22.16.0), npm 10.9.2. Tidak ada dependency eksternal karena npm registry tidak dapat diakses.

```bash
npm ci
npm test
npm run lint
npm run build
npm run dev
```
Buka http://127.0.0.1:5173. Landing `/`, workspace `/demo`. Untuk production static preview: `npm run preview`. Untuk port lain, set environment variable `PORT`. Jalankan satu aplikasi per port.

## Workflow
Coba Demo → edit atau import CSV → engine menghitung → review → finalisasi → ekspor CSV/JSON atau Cetak / PDF (browser print dialog). Perubahan data mereset keputusan dan finalisasi. Data tersimpan di browser; Reset memerlukan konfirmasi. AI tidak wajib.

## Integrasi
- Gemini: adapter lokal server-side, default off, fixed synthetic fixture, maks 3 request per proses lokal, timeout 10 detik. Gunakan `AI_ENABLED=true` hanya setelah memverifikasi Free Tier dan model. Jangan publish server lokal.
- Supabase: `supabase/schema.sql` adalah draft SQL dengan RLS per owner; `supabase/sync.mjs` CLI untuk laporan sintetis. Belum diaplikasikan atau diuji live.
- Google Drive: upload manual CSV/JSON/PDF hasil ekspor ke folder khusus produk; belum ada OAuth.
- Vercel: `vercel.json` static build, `/demo` rewrite. Gemini endpoint hanya pada local server, bukan fungsi cloud; AI fallback tetap bekerja. Deployment perlu persetujuan dan eligible plan.

## QA dan batasan
Lihat `docs/QA_REPORT.md`, `docs/test-output.txt`, `docs/browser-qa.txt`. Source original CASC PDF tidak tersedia; acuan master prompt v1.2. Bukan implementasi React/TypeScript/Vite karena registry npm tidak tersedia. Tidak ada klaim audit visual, WCAG, production security atau integrasi live.

## Dummy data untuk UAT

Dua skenario sintetis, CSV dan expected result JSON tersedia di `public/fixtures/uat/01_normal/` dan `public/fixtures/uat/02_bermasalah/`. Import sesuai workspace produk; data ini tidak otomatis dimasukkan ke Supabase.
