import React from 'react'
import styles from './ProgressLeaderboard.module.css'

const CHAPTER_COLORS = [
  '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6',
  '#ef4444', '#06b6d4', '#84cc16', '#f97316',
  '#ec4899', '#14b8a6', '#6366f1', '#a855f7',
]

function ChapterBar({ currentChapter, totalChapters }) {
  return (
    <div className={styles.barTrack}>
      {Array.from({ length: totalChapters }, (_, i) => (
        <div
          key={i}
          className={styles.barSegment}
          style={{
            backgroundColor: i < currentChapter ? CHAPTER_COLORS[i % CHAPTER_COLORS.length] : '#e5e7eb',
            width: `${100 / totalChapters}%`,
          }}
          title={`Chapter ${i + 1}`}
        />
      ))}
    </div>
  )
}

function UserRow({ entry, isMe }) {
  const initials = (entry.displayName || entry.username || '?')[0].toUpperCase()

  return (
    <div className={`${styles.row} ${isMe ? styles.mine : ''}`}>
      <div className={styles.userInfo}>
        <div className={styles.avatar}>
          {entry.avatarUrl
            ? <img src={entry.avatarUrl} alt={entry.displayName} />
            : <span>{initials}</span>
          }
        </div>
        <div>
          <div className={styles.displayName}>
            {entry.displayName || entry.username}
            {isMe && <span className={styles.meBadge}>Me</span>}
          </div>
          <div className={styles.status}>
            {entry.currentChapter === 0 ? 'Not started' :
             entry.currentChapter === entry.totalChapters ? 'Finished' : 'Reading'}
          </div>
        </div>
      </div>

      <div className={styles.chapterLabels}>
        {Array.from({ length: entry.totalChapters }, (_, i) => (
          <span key={i} className={styles.chapterLabel}>{i + 1}</span>
        ))}
      </div>

      <div className={styles.barWrapper}>
        <ChapterBar
          currentChapter={entry.currentChapter}
          totalChapters={entry.totalChapters}
        />
      </div>

      <div className={styles.percentage}>
        {entry.percentage}%
      </div>
    </div>
  )
}

export default function ProgressLeaderboard({ leaderboard, currentUserId, totalChapters }) {
  const allUserIds = new Set(leaderboard.map(e => e.userId))

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Progress Leaderboard</h2>
          <p className={styles.subtitle}>Track your reading progress with your book club!</p>
        </div>
        <div className={styles.chapterCount}>{totalChapters} chapters total</div>
      </div>

      {leaderboard.length === 0 ? (
        <div className={styles.empty}>No progress recorded yet. Be the first!</div>
      ) : (
        <div className={styles.list}>
          <div className={styles.columnHeaders}>
            <span>User</span>
            <span>Progress</span>
            <span className={styles.pctHeader}>Complete</span>
          </div>
          {leaderboard.map((entry) => (
            <UserRow
              key={entry.userId}
              entry={entry}
              isMe={entry.userId === currentUserId}
            />
          ))}
        </div>
      )}
    </div>
  )
}
