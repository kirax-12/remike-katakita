import { useEffect, useMemo, useRef, useState } from 'react'
import Board from './components/Board.tsx'
import Keyboard from './components/Keyboard.tsx'
import StatsModal from './components/StatsModal.tsx'
import {
  MAX_GUESSES,
  WORD_LENGTH,
  buildShareText,
  dailyWord,
  evaluateGuess,
  keyboardStates,
  loadDailyProgress,
  loadStats,
  randomWord,
  recordResult,
  saveDailyProgress,
  type GameStatus,
  type Mode,
  type Stats,
} from './lib/game.ts'
import { VALID_WORD_SET } from './lib/words.ts'

const WIN_MESSAGES = ['Sempurna!', 'Luar biasa!', 'Hebat!', 'Bagus!', 'Nyaris! Ugh.', 'Akhirnya masuk!']
const REVEAL_MS = WORD_LENGTH * 300 + 500

export default function App() {
  const [daily] = useState(() => dailyWord())
  const [mode, setMode] = useState<Mode>('daily')

  const [game, setGame] = useState(() => {
    const saved = loadDailyProgress()
    return {
      target: daily.word,
      guesses: saved?.guesses ?? [],
      status: (saved?.status ?? 'playing') as GameStatus,
    }
  })
  const [current, setCurrent] = useState('')
  const [stats, setStats] = useState<Stats>(() => loadStats())
  const [showStats, setShowStats] = useState(false)
  const [message, setMessage] = useState('')
  const [toast, setToast] = useState('')
  const [animatingRow, setAnimatingRow] = useState<number | null>(null)
  const [shakeCurrent, setShakeCurrent] = useState(false)

  const statsRecordedRef = useRef(game.status !== 'playing')
  const revealTimeoutRef = useRef<number | undefined>(undefined)
  const messageTimeoutRef = useRef<number | undefined>(undefined)
  const toastTimeoutRef = useRef<number | undefined>(undefined)

  const { target, guesses, status } = game

  const evaluations = useMemo(
    () => guesses.map((g) => evaluateGuess(g, target)),
    [guesses, target],
  )

  // Selama animasi flip berjalan, baris terakhir belum mewarnai keyboard.
  const keyboardGuesses = animatingRow !== null ? guesses.slice(0, -1) : guesses
  const keyStates = useMemo(
    () => keyboardStates(keyboardGuesses, target),
    [keyboardGuesses, target],
  )

  function flashMessage(text: string, sticky = false) {
    setMessage(text)
    window.clearTimeout(messageTimeoutRef.current)
    if (!sticky) {
      messageTimeoutRef.current = window.setTimeout(() => setMessage(''), 2000)
    }
  }

  function flashToast(text: string) {
    setToast(text)
    window.clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = window.setTimeout(() => setToast(''), 2200)
  }

  function rejectCurrent(text: string) {
    flashMessage(text)
    setShakeCurrent(true)
    window.setTimeout(() => setShakeCurrent(false), 450)
  }

  function startDaily() {
    window.clearTimeout(revealTimeoutRef.current)
    const saved = loadDailyProgress()
    statsRecordedRef.current = saved !== null && saved.status !== 'playing'
    setGame({
      target: daily.word,
      guesses: saved?.guesses ?? [],
      status: saved?.status ?? 'playing',
    })
    setCurrent('')
    setAnimatingRow(null)
    setMessage('')
    setShowStats(false)
  }

  function startRandom() {
    window.clearTimeout(revealTimeoutRef.current)
    statsRecordedRef.current = false
    setGame({ target: randomWord(), guesses: [], status: 'playing' })
    setCurrent('')
    setAnimatingRow(null)
    setMessage('')
    setShowStats(false)
  }

  function switchMode(next: Mode) {
    if (next === mode) return
    setMode(next)
    if (next === 'daily') startDaily()
    else startRandom()
  }

  function submit() {
    if (status !== 'playing' || animatingRow !== null) return
    if (current.length < WORD_LENGTH) {
      rejectCurrent('Kata harus 5 huruf.')
      return
    }
    if (!VALID_WORD_SET.has(current)) {
      rejectCurrent('Kata tidak ada di kamus.')
      return
    }

    const word = current
    const newGuesses = [...guesses, word]
    const won = word === target
    const lost = !won && newGuesses.length === MAX_GUESSES
    const newStatus: GameStatus = won ? 'won' : lost ? 'lost' : 'playing'

    setGame({ target, guesses: newGuesses, status })
    setCurrent('')
    setAnimatingRow(newGuesses.length - 1)
    setMessage('')

    if (mode === 'daily') {
      saveDailyProgress({ dateKey: daily.dateKey, guesses: newGuesses, status: newStatus })
    }

    revealTimeoutRef.current = window.setTimeout(() => {
      setAnimatingRow(null)
      if (won || lost) {
        setGame({ target, guesses: newGuesses, status: newStatus })
        if (!statsRecordedRef.current) {
          statsRecordedRef.current = true
          setStats((prev) => recordResult(prev, won))
        }
        flashMessage(won ? WIN_MESSAGES[newGuesses.length - 1] : `Kata yang benar: ${target}`, true)
        window.setTimeout(() => setShowStats(true), 650)
      }
    }, REVEAL_MS)
  }

  function handleKey(key: string) {
    if (showStats) return
    if (key === 'ENTER') {
      submit()
      return
    }
    if (status !== 'playing' || animatingRow !== null) return
    if (key === 'BACKSPACE') {
      setCurrent((c) => c.slice(0, -1))
    } else if (/^[A-Z]$/.test(key)) {
      setCurrent((c) => (c.length < WORD_LENGTH ? c + key : c))
    }
  }

  const handleKeyRef = useRef(handleKey)
  handleKeyRef.current = handleKey

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'Enter') handleKeyRef.current('ENTER')
      else if (e.key === 'Backspace') handleKeyRef.current('BACKSPACE')
      else if (/^[a-zA-Z]$/.test(e.key)) handleKeyRef.current(e.key.toUpperCase())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    return () => {
      window.clearTimeout(revealTimeoutRef.current)
      window.clearTimeout(messageTimeoutRef.current)
      window.clearTimeout(toastTimeoutRef.current)
    }
  }, [])

  async function share() {
    const text = buildShareText(mode, daily.dayNumber, guesses, target, status === 'won')
    try {
      await navigator.clipboard.writeText(text)
      flashToast('Hasil disalin ke papan klip!')
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
        flashToast('Hasil disalin ke papan klip!')
      } catch {
        flashToast('Gagal menyalin hasil.')
      }
      document.body.removeChild(area)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="logo">K</span>
          <div>
            <h1>KataKita</h1>
            <p>Tebak kata Bahasa Indonesia</p>
          </div>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => setShowStats(true)}>
          Statistik
        </button>
      </header>

      <div className="mode-switch" role="tablist" aria-label="Mode permainan">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'daily'}
          className={mode === 'daily' ? 'active' : ''}
          onClick={() => switchMode('daily')}
        >
          Harian
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'random'}
          className={mode === 'random' ? 'active' : ''}
          onClick={() => switchMode('random')}
        >
          Acak
        </button>
      </div>

      <p className="day-label">
        {mode === 'daily'
          ? `Kata Harian #${daily.dayNumber} — satu kata untuk semua orang hari ini`
          : 'Mode Acak — kata baru di setiap permainan'}
      </p>

      <div className="message" aria-live="polite">
        {message || (status === 'playing' ? 'Tebak kata 5 huruf dalam 6 kesempatan.' : '')}
      </div>

      <Board
        guesses={guesses}
        evaluations={evaluations}
        current={current}
        status={status}
        animatingRow={animatingRow}
        shakeCurrent={shakeCurrent}
      />

      <div className="legend">
        <span><span className="legend-tile state-correct">A</span> huruf &amp; posisi benar</span>
        <span><span className="legend-tile state-present">A</span> huruf ada, posisi salah</span>
        <span><span className="legend-tile state-absent">A</span> huruf tidak ada</span>
      </div>

      <Keyboard states={keyStates} onKey={handleKey} disabled={showStats} />

      {status !== 'playing' && (
        <div className="end-actions">
          <button type="button" className="btn btn-primary" onClick={share}>
            Bagikan Hasil
          </button>
          {mode === 'random' && (
            <button type="button" className="btn" onClick={startRandom}>
              Kata Baru
            </button>
          )}
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}

      <footer className="footer">KataKita — Remike Dev (Wiranata Sutoyo)</footer>

      <StatsModal
        open={showStats}
        stats={stats}
        status={status}
        mode={mode}
        target={target}
        onClose={() => setShowStats(false)}
        onShare={share}
        onPlayAgain={startRandom}
      />
    </div>
  )
}
