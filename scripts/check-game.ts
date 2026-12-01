// Pemeriksaan KataKita — jalankan: npm run check
// 1) Integritas kamus: semua kata tepat 5 huruf A-Z, tanpa duplikat,
//    target & ekstra tidak tumpang tindih, jumlah memenuhi syarat.
// 2) Logika huruf ganda (algoritma dua lintasan) pada kasus-kasus sulit.
// 3) Kata harian deterministik & teks bagikan terbentuk benar.

import assert from 'node:assert/strict'
import { ALL_VALID_WORDS, EXTRA_GUESSES, TARGET_WORDS } from '../src/lib/words.ts'
import { buildShareText, dailyWord, evaluateGuess } from '../src/lib/game.ts'

let passed = 0
function check(name: string, fn: () => void) {
  fn()
  passed++
  console.log(`  ✓ ${name}`)
}

console.log('Kamus:')
check('semua kata tepat 5 huruf kapital A-Z', () => {
  for (const w of ALL_VALID_WORDS) {
    assert.match(w, /^[A-Z]{5}$/, `kata tidak valid: "${w}"`)
  }
})
check(`kata target >= 80 (aktual: ${TARGET_WORDS.length})`, () => {
  assert.ok(TARGET_WORDS.length >= 80)
})
check(`total kata sah >= 150 (aktual: ${ALL_VALID_WORDS.length})`, () => {
  assert.ok(ALL_VALID_WORDS.length >= 150)
})
check('tidak ada duplikat di kata target', () => {
  assert.equal(new Set(TARGET_WORDS).size, TARGET_WORDS.length)
})
check('tidak ada duplikat di kata ekstra', () => {
  assert.equal(new Set(EXTRA_GUESSES).size, EXTRA_GUESSES.length)
})
check('target dan ekstra tidak tumpang tindih', () => {
  const targets = new Set(TARGET_WORDS)
  for (const w of EXTRA_GUESSES) assert.ok(!targets.has(w), `tumpang tindih: ${w}`)
})

console.log('Logika penilaian (huruf ganda):')
const C = 'correct'
const P = 'present'
const A = 'absent'
const cases: Array<[string, string, string[]]> = [
  // A ketiga pada tebakan harus abu: target cuma punya dua A, dua K tebakan kuning semua.
  ['AKAKA', 'KAKAK', [P, P, P, P, A]],
  // Tebakan persis sama -> semua hijau.
  ['KAKAK', 'KAKAK', [C, C, C, C, C]],
  // Tiga hijau di depan; A terakhir kuning karena masih ada satu A sisa di target.
  ['PAPUA', 'PAPAN', [C, C, C, A, P]],
  // Target SISIR punya S dan I ganda; tebakan SUSHI: I terakhir kuning, bukan hijau.
  ['SUSHI', 'SISIR', [C, A, C, A, P]],
  // C kedua pada CICAK harus abu: satu-satunya C di CINTA sudah hijau.
  ['CICAK', 'CINTA', [C, C, A, P, A]],
  // T dan E ganda pada tebakan, tunggal di target dan sudah hijau -> sisanya abu.
  ['TETES', 'PETIR', [A, C, C, A, A]],
  // Tidak ada huruf yang sama sama sekali.
  ['KOKOH', 'DUNIA', [A, A, A, A, A]],
]
for (const [guess, target, expected] of cases) {
  check(`${guess} vs ${target} -> ${expected.join(',')}`, () => {
    assert.deepEqual(evaluateGuess(guess, target), expected)
  })
}

console.log('Kata harian & bagikan:')
check('kata harian deterministik untuk tanggal yang sama', () => {
  const d = new Date(2026, 11, 1)
  assert.equal(dailyWord(d).word, dailyWord(d).word)
  assert.ok(TARGET_WORDS.includes(dailyWord(d).word))
})
check('nomor hari bertambah tepat 1 per hari', () => {
  const a = dailyWord(new Date(2026, 11, 1)).dayNumber
  const b = dailyWord(new Date(2026, 11, 2)).dayNumber
  assert.equal(b - a, 1)
})
check('teks bagikan berisi grid emoji sesuai jumlah tebakan', () => {
  const text = buildShareText('random', 0, ['CINTA', 'DUNIA'], 'DUNIA', true)
  const lines = text.split('\n').filter((l) => l.includes('🟩') || l.includes('🟨') || l.includes('⬛'))
  assert.equal(lines.length, 2)
  assert.ok(text.startsWith('KataKita Acak 2/6'))
})

console.log(`\nSemua ${passed} pemeriksaan LOLOS.`)
console.log(`Ringkasan kamus: ${TARGET_WORDS.length} kata target + ${EXTRA_GUESSES.length} kata ekstra = ${ALL_VALID_WORDS.length} kata sah.`)
