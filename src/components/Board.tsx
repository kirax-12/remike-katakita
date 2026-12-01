import { MAX_GUESSES, WORD_LENGTH, type GameStatus, type LetterState } from '../lib/game.ts'

interface BoardProps {
  guesses: string[]
  evaluations: LetterState[][]
  current: string
  status: GameStatus
  animatingRow: number | null
  shakeCurrent: boolean
}

function EvaluatedTile({ letter, state, flip, delay }: {
  letter: string
  state: LetterState
  flip: 'animate' | 'done'
  delay: number
}) {
  return (
    <div className="tile">
      <div
        className={`tile-inner ${flip === 'done' ? 'flipped' : 'flipping'}`}
        style={flip === 'animate' ? { animationDelay: `${delay}ms` } : undefined}
      >
        <div className="tile-face tile-front">{letter}</div>
        <div className={`tile-face tile-back state-${state}`}>{letter}</div>
      </div>
    </div>
  )
}

export default function Board({ guesses, evaluations, current, status, animatingRow, shakeCurrent }: BoardProps) {
  const rows = []

  for (let r = 0; r < MAX_GUESSES; r++) {
    if (r < guesses.length) {
      const guess = guesses[r]
      rows.push(
        <div className="board-row" key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, c) => (
            <EvaluatedTile
              key={c}
              letter={guess[c]}
              state={evaluations[r][c]}
              flip={animatingRow === r ? 'animate' : 'done'}
              delay={c * 300}
            />
          ))}
        </div>,
      )
    } else if (r === guesses.length && status === 'playing') {
      rows.push(
        <div className={`board-row ${shakeCurrent ? 'shake' : ''}`} key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, c) => {
            const letter = current[c] ?? ''
            return (
              <div className="tile" key={c}>
                <div className={`tile-face tile-current ${letter ? 'filled' : ''}`} key={letter}>
                  {letter}
                </div>
              </div>
            )
          })}
        </div>,
      )
    } else {
      rows.push(
        <div className="board-row" key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, c) => (
            <div className="tile" key={c}>
              <div className="tile-face tile-current" />
            </div>
          ))}
        </div>,
      )
    }
  }

  return <div className="board">{rows}</div>
}
