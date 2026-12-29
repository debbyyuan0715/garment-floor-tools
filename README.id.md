# Alat Lantai Garmen

**Alat lantai produksi yang bisa dipakai tanpa jaringan.** Bahasa tersedia: Mandarin Tradisional, English, Bahasa Indonesia, Jepang, dan Portugis Brasil. Bahasa mengikuti browser, dan pilihan disimpan di perangkat.

- Situs: https://debbyyuan0715.github.io/garment-floor-tools/
- Alat luring satu file: https://debbyyuan0715.github.io/garment-floor-tools/offline/
- Lisensi: [MIT](./LICENSE)

Bahasa lain: [English](./README.md) · [繁體中文](./README.zh-Hant.md) · [日本語](./README.ja.md) · [Português (Brasil)](./README.pt-BR.md)

## Kenapa dibuat

Pabrik garmen kecil dan menengah sering punya Wi-Fi lantai yang lemah. Supervisor, QC, dan kepala lini masih memakai tabel cetak, kalkulator, dan chat, sering dengan beda bahasa antara manajer dan staf lini.

Repo ini mengganti spreadsheet yang mudah rusak dengan:

- Situs penjelasan statis yang dibangun dengan `python3 build.py` (tanpa pip install).
- Satu file HTML, `assets/offline/index.html`, yang jalan tanpa jaringan setelah dibuka. Catatan tetap di `localStorage` browser.

Tidak memuat font luar. File luring tidak mengirim permintaan jaringan. Situs penjelasan yang sudah terbit tetap memakai tag analitik yang sudah ada; alat luring tidak.

## Alat luring

1. **Keseimbangan lini jahit** — waktu shift, target harian, SAM, dan operator. Menampilkan takt, bottleneck, kapasitas, efisiensi keseimbangan, dan diagram pitch.
2. **Papan hasil per jam** — hasil per jam, cacat, capaian, efisiensi, dan ekspor CSV.
3. **Cek AQL barang jadi** — sampling tunggal normal ANSI/ASQ Z1.4 / ISO 2859-1, hitung cacat, PASS/FAIL, dan laporan yang bisa dicetak.
4. **Stok gulungan kain dan aksesoris** — gulungan, lot celup, yard atau meter, lokasi, label QR, serta pindai atau tempel.
5. **Cadangan dan istilah** — cadangan/pulihkan JSON dan daftar istilah lima bahasa.

## Bangun dan cek

```bash
python3 build.py check
python3 build.py --prod
python3 tests/test_calcs.py
```

File luring disalin apa adanya ke `public/offline/index.html`.

## Standar

Tabel sampling mengikuti ANSI/ASQ Z1.4-2003 (R2018) dan sampling tunggal normal ISO 2859-1. Selalu cek edisi yang disebut di purchase order. ISO 2859-1:2026 terbit pada 2026-01-22.

Berat kain memakai yard internasional dan pound avoirdupois 1959 yang tepat.

Proyek ini tidak berisi data internal pabrik, nama buyer, atau tarif internal.
