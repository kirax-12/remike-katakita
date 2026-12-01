import { TARGET_WORDS } from './words.ts'

export const WORD_LENGTH = 5
export const MAX_GUESSES = 6

export type LetterState = 'correct' | 'present' | 'absent'
export type GameStatus = 'playing' | 'won' | 'lost'
export type Mode = 'daily' | 'random'

/**
 * Nilai satu tebakan terhadap kata target.
 *
 * Algoritma dua lintasan (standar Wordle) supaya huruf ganda adil:
 * 1. Tandai dulu semua posisi yang persis sama ("correct"/hijau) dan
 *    hitung sisa huruf target yang belum terpakai.
 * 2. Lintasan kedua: huruf tebakan hanya jadi "present"/kuning selama
 *    sisa huruf itu di target masih ada.
 *
 * Contoh: target KAKAK, tebakan AKAKA -> huruf A ketiga jadi "absent"
 * karena target hanya punya dua A.
 */
export function evaluateGuess(guess: string, target: string): LetterState[] {
  const result: LetterState[] = Array<LetterState>(WORD_LENGTH).fill('absent')
  const remaining = new Map<string, number>()

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === target[i]) {
      result[i] = 'correct'
    } else {
      remaining.set(target[i], (remaining.get(target[i]) ?? 0) + 1)
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue
    const ch = guess[i]
    const left = remaining.get(ch) ?? 0
    if (left > 0) {
      result[i] = 'present'
      remaining.set(ch, left - 1)
    }
  }

  return result
}

/** Keadaan terbaik tiap huruf untuk keyboard (correct > present > absent). */
export function keyboardStates(guesses: string[], target: string): Map<string, LetterState> {
  const rank: Record<LetterState, number> = { absent: 0, present: 1, correct: 2 }
  const states = new Map<string, LetterState>()
  for (const guess of guesses) {
    const evaluation = evaluateGuess(guess, target)
    for (let i = 0; i < WORD_LENGTH; i++) {
      const ch = guess[i]
      const prev = states.get(ch)
      if (!prev || rank[evaluation[i]] > rank[prev]) {
        states.set(ch, evaluation[i])
      }
    }
  }
  return states
}

// --- Kata harian -----------------------------------------------------------

const EPOCH = new Date(2025, 0, 1) // 1 Januari 2025 = hari ke-0

export function dateKeyOf(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function dayNumberOf(d: Date): number {
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const epoch = new Date(EPOCH.getFullYear(), EPOCH.getMonth(), EPOCH.getDate()).getTime()
  return Math.round((start - epoch) / 86_400_000)
}

export function dailyWord(d: Date = new Date()): { word: string; dayNumber: number; dateKey: string } {
  const dayNumber = dayNumberOf(d)
  const index = ((dayNumber % TARGET_WORDS.length) + TARGET_WORDS.length) % TARGET_WORDS.length
  return { word: TARGET_WORDS[index], dayNumber, dateKey: dateKeyOf(d) }
}

export function randomWord(): string {
  return TARGET_WORDS[Math.floor(Math.random() * TARGET_WORDS.length)]
}

// --- Statistik ---------------------------------------------------------------

export interface Stats {
  played: number
  wins: number
  currentStreak: number
  maxStreak: number
}

export const EMPTY_STATS: Stats = { played: 0, wins: 0, currentStreak: 0, maxStreak: 0 }

const STATS_KEY = 'katakita:stats:v1'

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY)
    if (!raw) return { ...EMPTY_STATS }
    const parsed = JSON.parse(raw) as Partial<Stats>
    return {
      played: parsed.played ?? 0,
      wins: parsed.wins ?? 0,
      currentStreak: parsed.currentStreak ?? 0,
      maxStreak: parsed.maxStreak ?? 0,
    }
  } catch {
    return { ...EMPTY_STATS }
  }
}

export function recordResult(stats: Stats, won: boolean): Stats {
  const next: Stats = {
    played: stats.played + 1,
    wins: stats.wins + (won ? 1 : 0),
    currentStreak: won ? stats.currentStreak + 1 : 0,
    maxStreak: won ? Math.max(stats.maxStreak, stats.currentStreak + 1) : stats.maxStreak,
  }
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(next))
  } catch {
    // penyimpanan tidak tersedia; statistik sesi ini saja yang hilang
  }
  return next
}

// --- Simpan progres kata harian ----------------------------------------------

export interface DailyProgress {
  dateKey: string
  guesses: string[]
  status: GameStatus
}

const DAILY_KEY = 'katakita:daily:v1'

export function loadDailyProgress(): DailyProgress | null {
  try {
    const raw = localStorage.getItem(DAILY_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as DailyProgress
    if (parsed.dateKey !== dateKeyOf(new Date())) return null
    if (!Array.isArray(parsed.guesses)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveDailyProgress(progress: DailyProgress): void {
  try {
    localStorage.setItem(DAILY_KEY, JSON.stringify(progress))
  } catch {
    // abaikan bila penyimpanan penuh/diblokir
  }
}

// --- Bagikan hasil -------------------------------------------------------------

const STATE_EMOJI: Record<LetterState, string> = {
  correct: '🟩',
  present: '🟨',
  absent: '⬛',
}

export function buildShareText(
  mode: Mode,
  dayNumber: number,
  guesses: string[],
  target: string,
  won: boolean,
): string {
  const score = won ? `${guesses.length}/${MAX_GUESSES}` : `X/${MAX_GUESSES}`
  const title = mode === 'daily' ? `KataKita Harian #${dayNumber} ${score}` : `KataKita Acak ${score}`
  const grid = guesses
    .map((g) => evaluateGuess(g, target).map((s) => STATE_EMOJI[s]).join(''))
    .join('\n')
  return `${title}\n\n${grid}`
}
