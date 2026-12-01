import type { LetterState } from '../lib/game.ts'

interface KeyboardProps {
  states: Map<string, LetterState>
  onKey: (key: string) => void
  disabled: boolean
}

const ROWS: string[][] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
]

export default function Keyboard({ states, onKey, disabled }: KeyboardProps) {
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="keyboard-row" key={r}>
          {row.map((key) => {
            const isWide = key === 'ENTER' || key === 'BACKSPACE'
            const state = isWide ? undefined : states.get(key)
            const label = key === 'BACKSPACE' ? '⌫' : key === 'ENTER' ? 'ENTER' : key
            return (
              <button
                type="button"
                key={key}
                className={`key ${isWide ? 'key-wide' : ''} ${state ? `state-${state}` : ''}`}
                onClick={() => onKey(key)}
                disabled={disabled}
                aria-label={key === 'BACKSPACE' ? 'Hapus huruf' : key === 'ENTER' ? 'Kirim tebakan' : `Huruf ${key}`}
              >
                {label}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
