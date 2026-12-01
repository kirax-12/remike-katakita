# KataKita — Tebak Kata Bahasa Indonesia

Game tebak kata 5 huruf dalam 6 kesempatan, khusus Bahasa Indonesia. Tebak dengan keyboard di layar atau keyboard fisik, ikuti petunjuk warnanya, dan bagikan hasilmu dalam grid emoji.

Dibangun dari nol dengan React + TypeScript + Vite — semua file konfigurasi dan kode ditulis manual, tanpa generator/scaffold.

## Cara Main

1. Ketik tebakan berupa kata Bahasa Indonesia 5 huruf, lalu tekan **ENTER**.
2. Setiap huruf berubah warna:
   - 🟩 **Hijau** — huruf dan posisinya benar.
   - 🟨 **Kuning** — huruf ada di kata, tapi posisinya salah.
   - ⬛ **Abu** — huruf tidak ada di kata.
3. Huruf ganda dinilai adil: kalau kata hanya punya satu huruf A, tebakan dengan dua A hanya mewarnai satu A (yang satunya abu).
4. Menang kalau ketemu sebelum 6 tebakan habis.

## Mode Permainan

- **Harian** — satu kata yang sama untuk semua pemain di hari itu (bernomor, mis. Kata Harian #701). Progres tersimpan otomatis, jadi boleh ditinggal dan dilanjutkan. Kata baru muncul setiap tengah malam.
- **Acak** — kata acak baru di setiap permainan, cocok buat main berkali-kali.

## Fitur

- Kamus 282 kata sah: 196 kata jawaban + 86 kata tebakan tambahan, semuanya kata umum Bahasa Indonesia dan terverifikasi program (panjang, duplikat, tumpang tindih).
- Algoritma penilaian dua lintasan (hijau dulu, lalu kuning dibatasi sisa huruf) — kasus huruf ganda seperti KAKAK vs AKAKA dinilai persis seperti Wordle.
- Statistik persisten di localStorage: jumlah main, persentase menang, kemenangan beruntun saat ini & terbaik.
- Tombol **Bagikan Hasil** menyalin grid emoji (🟩🟨⬛) ke papan klip.
- Animasi flip ubin per huruf, efek pop saat mengetik, dan guncangan saat kata ditolak.
- Responsif sampai lebar ponsel; keyboard di layar + dukungan keyboard fisik.

## Teknologi

- React 19 + TypeScript (mode strict, `tsc -b` bersih tanpa error)
- Vite 8 dengan base path `/remike-katakita/` (siap GitHub Pages)
- CSS murni — tanpa framework UI, tanpa gradasi ungu-biru generik; palet kertas hangat + hijau/kuning/abu solid
- Tanpa backend; statistik & progres harian disimpan di localStorage

## Menjalankan

```bash
npm install
npm run dev       # server pengembangan
npm run build     # cek tipe + build produksi ke dist/
npm run preview   # pratinjau hasil build
npm run check     # uji kamus + logika huruf ganda (16 pemeriksaan)
```

`npm run check` menjalankan `scripts/check-game.ts`: memverifikasi seluruh kamus (tepat 5 huruf A–Z, ≥80 kata target, ≥150 kata sah, tanpa duplikat) dan 7 kasus penilaian huruf ganda yang sulit, plus determinisme kata harian dan format teks bagikan.

## Struktur

```
src/
  lib/
    words.ts   # kamus: TARGET_WORDS (jawaban) + EXTRA_GUESSES (tebakan sah)
    game.ts    # penilaian dua lintasan, kata harian, statistik, teks bagikan
  components/
    Board.tsx      # papan 6x5 dengan ubin flip dua sisi
    Keyboard.tsx   # keyboard QWERTY di layar
    StatsModal.tsx # jendela statistik & hasil akhir
  App.tsx      # state permainan, mode Harian/Acak, penyimpanan progres
scripts/
  check-game.ts  # rangkaian pemeriksaan otomatis
```

## Lisensi

MIT

---

Remike Dev (Wiranata Sutoyo)
