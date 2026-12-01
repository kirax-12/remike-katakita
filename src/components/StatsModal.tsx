import type { GameStatus, Mode, Stats } from '../lib/game.ts'

interface StatsModalProps {
  open: boolean
  stats: Stats
  status: GameStatus
  mode: Mode
  target: string
  onClose: () => void
  onShare: () => void
  onPlayAgain: () => void
}

export default function StatsModal({
  open,
  stats,
  status,
  mode,
  target,
  onClose,
  onShare,
  onPlayAgain,
}: StatsModalProps) {
  if (!open) return null

  const winPct = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0
  const gameOver = status !== 'playing'

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup">
          ×
        </button>
        <h2>Statistik</h2>

        <div className="stats-grid">
          <div className="stat">
            <span className="stat-value">{stats.played}</span>
            <span className="stat-label">Main</span>
          </div>
          <div className="stat">
            <span className="stat-value">{winPct}%</span>
            <span className="stat-label">Menang</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats.currentStreak}</span>
            <span className="stat-label">Beruntun</span>
          </div>
          <div className="stat">
            <span className="stat-value">{stats.maxStreak}</span>
            <span className="stat-label">Terbaik</span>
          </div>
        </div>

        {gameOver && (
          <div className="modal-result">
            {status === 'won' ? (
              <p className="result-text">🎉 Kamu menang! Katanya: <strong>{target}</strong></p>
            ) : (
              <p className="result-text">Kata yang benar: <strong>{target}</strong></p>
            )}
            <div className="modal-actions">
              <button type="button" className="btn btn-primary" onClick={onShare}>
                Bagikan Hasil
              </button>
              {mode === 'random' ? (
                <button type="button" className="btn" onClick={onPlayAgain}>
                  Main Lagi
                </button>
              ) : (
                <p className="daily-note">Kata harian baru muncul besok. Sementara, coba Mode Acak!</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
