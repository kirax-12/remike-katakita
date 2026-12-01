// Kamus KataKita.
// TARGET_WORDS: kata jawaban (kata umum yang dikenal luas).
// EXTRA_GUESSES: kata sah untuk tebakan, tapi tidak dipakai sebagai jawaban.
// Semua kata diverifikasi panjang & keunikannya oleh scripts/check-game.ts.

export const TARGET_WORDS: string[] = [
  'DUNIA', 'CINTA', 'RUMAH', 'PIKIR', 'TULIS', 'MINUM', 'TIDUR', 'PASAR', 'KURSI', 'LAMPU',
  'PINTU', 'TANAH', 'OMBAK', 'HUJAN', 'ANGIN', 'PANAS', 'MALAM', 'SIANG', 'BULAN', 'MULUT',
  'LEHER', 'PERUT', 'DARAH', 'NYAWA', 'HIDUP', 'LAHIR', 'BATUK', 'DEMAM', 'SAKIT', 'SEHAT',
  'MURID', 'SISWA', 'KELAS', 'HOTEL', 'MOBIL', 'MOTOR', 'KAPAL', 'JALAN', 'SAWAH', 'HUTAN',
  'DANAU', 'PULAU', 'PERAK', 'HARGA', 'MURAH', 'MAHAL', 'MAKAN', 'MASAK', 'RESEP', 'GARAM',
  'CABAI', 'TELUR', 'SAYUR', 'JERUK', 'NANAS', 'BERAS', 'SUARA', 'MUSIK', 'PUISI', 'SAJAK',
  'KORAN', 'RADIO', 'TINJU', 'GULAT', 'CATUR', 'KARTU', 'KAKAK', 'NENEK', 'KAKEK', 'PAMAN',
  'PUTRI', 'PUTRA', 'TEMAN', 'SOPIR', 'PILOT', 'AKTOR', 'ARTIS', 'ATLET', 'WASIT', 'JUARA',
  'KULIT', 'BETIS', 'LUTUT', 'SARAF', 'LIMPA', 'BAKSO', 'GULAI', 'RAWON', 'PECEL', 'TEMPE',
  'ONCOM', 'DODOL', 'WAJIK', 'BIHUN', 'JAMUR', 'BAYAM', 'TALAS', 'TIMUN', 'TOMAT', 'BADAI',
  'PETIR', 'KILAT', 'SALJU', 'EMBUN', 'KABUT', 'TOPAN', 'GEMPA', 'PASIR', 'BUNGA', 'MAWAR',
  'TULIP', 'BAMBU', 'ROTAN', 'PINUS', 'HEWAN', 'DOMBA', 'BEBEK', 'ANGSA', 'ELANG', 'GAGAK',
  'TIKUS', 'SINGA', 'GAJAH', 'BADAK', 'ZEBRA', 'KATAK', 'KODOK', 'UDANG', 'PENYU', 'BUAYA',
  'CICAK', 'LEBAH', 'TAWON', 'SEMUT', 'LALAT', 'KECOA', 'SIPUT', 'KEONG', 'KAMAR', 'DAPUR',
  'RUANG', 'PAGAR', 'TAMAN', 'TERAS', 'KOLAM', 'SUMUR', 'KERAN', 'EMBER', 'SABUN', 'SAMPO',
  'SIKAT', 'SISIR', 'PISAU', 'GARPU', 'GELAS', 'PANCI', 'WAJAN', 'MESIN', 'KIPAS', 'BAGUS',
  'JELEK', 'MANIS', 'PAHIT', 'PEDAS', 'GURIH', 'LEZAT', 'SEGAR', 'BUSUK', 'BASAH', 'LICIN',
  'PADAT', 'LUNAK', 'EMPUK', 'RAPUH', 'KOKOH', 'LEMAH', 'LELAH', 'LAPAR', 'PENUH', 'RAMAI',
  'SUNYI', 'DAMAI', 'SERAM', 'BIASA', 'BEBAS', 'GAGAL', 'MUJUR', 'MARAH', 'TAKUT', 'SEDIH',
  'KAGET', 'HERAN', 'YAKIN', 'BENCI', 'RINDU', 'INGAT',
]

export const EXTRA_GUESSES: string[] = [
  'ABADI', 'ABJAD', 'ABSEN', 'ACARA', 'AGAMA', 'AKHIR', 'AKRAB', 'AKTIF', 'ALIBI', 'AMPAS',
  'AMPUN', 'ANCAM', 'ANDAI', 'ANEKA', 'ANTAR', 'ANTIK', 'ANTRI', 'APUNG', 'ARANG', 'ARENA',
  'AROMA', 'ASASI', 'ASPAL', 'ASYIK', 'AURAT', 'BAHAN', 'BAJAK', 'BAKAL', 'BAKAR', 'BAKAT',
  'BAKTI', 'BALAP', 'BALAS', 'BALIK', 'BALOK', 'BANTU', 'BAPAK', 'BARAT', 'BASUH', 'BATAL',
  'BATAS', 'BATIK', 'BATIN', 'BAWAH', 'BAYAR', 'BEBAL', 'BEBAN', 'BECAK', 'BEDAH', 'BEDAK',
  'BEGAL', 'BEKAL', 'BELAH', 'BELAS', 'BELIA', 'BELIT', 'BELOK', 'BELUM', 'BELUT', 'BENAM',
  'BENAR', 'BENDA', 'BENIH', 'BENUA', 'CABUT', 'CACAT', 'CADAR', 'CAGAR', 'CAKAP', 'CAKAR',
  'CALON', 'CAMAR', 'CANDA', 'CAPAI', 'CATAT', 'CAWAN', 'CEKIK', 'CELAH', 'CELUP', 'CEMAS',
  'CERAH', 'CERCA', 'CEREK', 'CERIA', 'CERNA', 'CEPAT',
]

export const ALL_VALID_WORDS: string[] = [...TARGET_WORDS, ...EXTRA_GUESSES]

export const VALID_WORD_SET: ReadonlySet<string> = new Set(ALL_VALID_WORDS)
