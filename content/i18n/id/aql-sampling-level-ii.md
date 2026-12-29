---
title: Sampling AQL garmen: Level Inspeksi Umum II
description: Pakai Level Inspeksi Umum II, AQL 2.5 untuk cacat mayor dan 4.0 untuk cacat minor, untuk tahu berapa pcs dicek serta angka terima / tolak. Menjelaskan huruf kode, aturan panah, dan bahwa ISO 2859-1:2026 sudah terbit.
---
**Tulisan inspeksi garmen yang paling umum: Level Inspeksi Umum II, sampling tunggal normal, cacat mayor AQL 2.5, cacat minor AQL 4.0, dan cacat kritis biasanya disepakati terima 0.** Berapa pcs dicek tidak ditentukan oleh AQL. Itu ditentukan oleh huruf dari ukuran lot. AQL hanya mengubah angka terima (Ac) dan angka tolak (Re) pada sampel itu.

> Tabel dan kalkulator di halaman ini mengikuti tabel sampling tunggal normal ISO 2859-1:**1999** / ANSI/ASQ Z1.4-2003 (R2018) yang umum dipakai, dan hanya mencantumkan Level Inspeksi Umum II, AQL 2.5 dan 4.0. Ini bukan standar lengkap. ISO 2859-1:**2026** terbit pada 2026-01-22 (edisi ketiga, termasuk pembaruan skip-lot). Pakai edisi yang disebut di kontrak. Keputusan di lantai mengikuti buku panduan buyer dan standar resmi, bukan halaman ini saja.

{{calc:aql}}

## Apa itu AQL, dan apa yang bukan

AQL (Acceptance Quality Limit) adalah parameter rencana sampling: kualitas rata-rata proses terburuk yang masih dianggap diterima jika lot dikirim berturut-turut. Ini **bukan** “lot ini boleh cacat 2.5%”, dan bukan persen sampling.

Untuk lot 5.000 pcs, Level II, AQL 2.5, periksa 200 pcs. Cacat mayor: terima jika 10 atau kurang, tolak mulai 11. Lulus sampel tetap tidak membuktikan seluruh lot di bawah 2.5% cacat.

## Cara cari: tiga langkah

1. Pakai ukuran lot dan level inspeksi untuk mencari **huruf sampel** (A, B, C…Q). Garmen biasanya memakai Level Inspeksi Umum II.
2. Huruf menunjuk jumlah sampel tabel. Misalnya L = 200 pcs, K = 125, J = 80.
3. Di baris yang sama, baca AQL yang disepakati untuk mendapat Ac / Re. Cacat ≤ Ac terima; ≥ Re tolak. Pada sampling tunggal normal, Re biasanya Ac + 1.

Sampel yang sama dicek untuk kritis, mayor, dan minor. Jika salah satu kelas sampai tolak, lot gagal. Aturan kelas mengikuti buku panduan buyer. Situs ini tidak membuat keputusan.

## Cara huruf (Level Inspeksi Umum II)

Rentang lot, huruf, dan jumlah sampel **tabel** untuk Level II. Jika sel AQL adalah panah, jumlah sampel nyata pindah ke baris yang ditunjuk panah (bagian berikutnya).

| Ukuran lot (pcs) | Huruf | Jumlah sampel tabel |
| --- | --- | --- |
| 2–8 | A | 2 |
| 9–15 | B | 3 |
| 16–25 | C | 5 |
| 26–50 | D | 8 |
| 51–90 | E | 13 |
| 91–150 | F | 20 |
| 151–280 | G | 32 |
| 281–500 | H | 50 |
| 501–1,200 | J | 80 |
| 1,201–3,200 | K | 125 |
| 3,201–10,000 | L | 200 |
| 10,001–35,000 | M | 315 |
| 35,001–150,000 | N | 500 |
| 150,001–500,000 | P | 800 |
| 500,001 ke atas | Q | 1,250 |

## Aturan panah (lot kecil paling mudah salah)

Beberapa sel “huruf × AQL” di tabel utama bukan angka. Isinya panah naik atau turun:

- **Panah turun**: pakai baris pertama di bawah pada kolom itu yang punya Ac/Re, dan ubah jumlah sampel bersamanya (biasanya cek lebih banyak).
- **Panah naik**: pakai baris pertama di atas yang punya Ac/Re (biasanya cek lebih sedikit).
- Jika jumlah sampel baru ≥ lot, ganti menjadi **periksa 100%**.

Jadi jangan hafal “huruf E selalu cek 13”. Pada AQL 2.5, huruf E (lot 51–90) adalah panah turun, jadi rencana pindah ke huruf F: 20 pcs, Ac 1 / Re 2.

Kalkulator situs ini sudah memakai panah untuk kolom 2.5 dan 4.0. AQL lain, inspeksi ketat atau longgar, dan sampling ganda tidak ada di halaman ini.

## Hasil umum garmen (panah sudah diterapkan)

Level Inspeksi Umum II, sampling tunggal normal. Cacat kritis tidak ada di tabel. Kebanyakan order menyepakati terima 0 secara terpisah (satu kritis di sampel yang sama menolak lot).

| Ukuran lot (pcs) | Huruf | Sampel AQL 2.5 (mayor) | Sampel AQL 4.0 (minor) |
| --- | --- | --- | --- |
| 2–8 | A | 5 pcs, Ac 0 / Re 1 (↓C; 100% jika lot lebih kecil) | 3 pcs, Ac 0 / Re 1 (↓B; 100% jika lot lebih kecil) |
| 9–15 | B | 5 pcs, Ac 0 / Re 1 (↓C) | 3 pcs, Ac 0 / Re 1 |
| 16–25 | C | 5 pcs, Ac 0 / Re 1 | 3 pcs, Ac 0 / Re 1 (↑B) |
| 26–50 | D | 5 pcs, Ac 0 / Re 1 (↑C) | 13 pcs, Ac 1 / Re 2 (↓E) |
| 51–90 | E | 20 pcs, Ac 1 / Re 2 (↓F) | 13 pcs, Ac 1 / Re 2 |
| 91–150 | F | 20 pcs, Ac 1 / Re 2 | 20 pcs, Ac 2 / Re 3 |
| 151–280 | G | 32 pcs, Ac 2 / Re 3 | 32 pcs, Ac 3 / Re 4 |
| 281–500 | H | 50 pcs, Ac 3 / Re 4 | 50 pcs, Ac 5 / Re 6 |
| 501–1,200 | J | 80 pcs, Ac 5 / Re 6 | 80 pcs, Ac 7 / Re 8 |
| 1,201–3,200 | K | 125 pcs, Ac 7 / Re 8 | 125 pcs, Ac 10 / Re 11 |
| 3,201–10,000 | L | 200 pcs, Ac 10 / Re 11 | 200 pcs, Ac 14 / Re 15 |
| 10,001–35,000 | M | 315 pcs, Ac 14 / Re 15 | 315 pcs, Ac 21 / Re 22 |
| 35,001–150,000 | N | 500 pcs, Ac 21 / Re 22 | 315 pcs, Ac 21 / Re 22 (↑M) |
| 150,001 ke atas | P/Q | 500 pcs, Ac 21 / Re 22 (↑N) | 315 pcs, Ac 21 / Re 22 (↑M) |

## Dua contoh hitungan

**3.000 atasan** (masuk 1.201–3.200) → huruf K. Periksa 125 pcs dari sampel yang sama: mayor AQL 2.5 adalah Ac 7 / Re 8; minor AQL 4.0 adalah Ac 10 / Re 11. Jika mayor 7 dan minor 11, minor sudah sampai tolak, jadi lot gagal.

**5.000 pcs** (masuk 3.201–10.000) → huruf L, periksa 200: AQL 2.5 adalah Ac 10 / Re 11; AQL 4.0 adalah Ac 14 / Re 15.

## Tiga nama, satu keluarga tabel

- **ISO 2859-1**: standar internasional. Edisi 1999 (dengan amandemen kemudian) dulu sering disebut di order garmen. Edisi ketiga 2026 sudah terbit.
- **ANSI/ASQ Z1.4-2003 (R2018)**: standar nasional AS, edisi 2003 dikonfirmasi ulang 2018. Huruf, jumlah sampel, dan Ac/Re untuk sampling tunggal normal sama dengan ISO 2859-1:1999. Aturan pindah ke inspeksi ketat atau longgar bisa beda, jadi order harus menulis buku yang mana.
- **MIL-STD-105E**: standar militer AS yang sudah ditarik, dan nenek moyang dua standar di atas. Jika order lama masih menulis 105E, konfirmasi ke buyer standar mana yang dipakai sekarang.

GB/T 2828.1 Tiongkok adalah versi padanan dari keluarga sampling atribut yang sama. Jika order menulis GB/T, pakai teks asli edisi itu.

## Catatan

- Level inspeksi I dan III, serta level khusus S-1 sampai S-4, memakai huruf lain. Kalkulator ini tidak mencakupnya.
- Inspeksi ketat, longgar, sampling ganda atau jamak, dan skip-lot (salah satu isi edisi 2026) di luar halaman ini.
- Sampling harus acak dan mencakup semua karton, warna, dan ukuran. Halaman ini hanya menjawab “cek berapa pcs, dan berapa cacat yang gagal”.
