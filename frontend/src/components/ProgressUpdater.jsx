import React, { useState, useEffect } from 'react'
import { updateProgress } from '../services/api'
import styles from './ProgressUpdater.module.css'

export default function ProgressUpdater({ bookId, totalChapters, currentChapter, onUpdated }) {
  const [value, setValue] = useState(currentChapter ?? 0)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setValue(currentChapter ?? 0)
  }, [currentChapter])

  const handleUpdate = async () => {
    setSaving(true)
    try {
      const res = await updateProgress({ bookId, currentChapter: value })
      onUpdated(res.data)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }

  const pct = totalChapters > 0 ? Math.round((value / totalChapters) * 100) : 0

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <h3 className={styles.title}>Update Your Progress</h3>
        <p className={styles.subtitle}>Drag the slider to update how far you've read.</p>

        <div className={styles.sliderSection}>
          <div className={styles.chapterTicks}>
            {Array.from({ length: totalChapters + 1 }, (_, i) => (
              <span key={i} className={styles.tick}>{i}</span>
            ))}
          </div>

          <div className={styles.sliderWrapper}>
            <input
              type="range"
              min={0}
              max={totalChapters}
              value={value}
              onChange={e => setValue(Number(e.target.value))}
              className={styles.slider}
              style={{ '--pct': `${pct}%` }}
            />
            {value > 0 && (
              <div
                className={styles.tooltip}
                style={{ left: `${pct}%` }}
              >
                You're here!
              </div>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <span className={styles.currentLabel}>
            {value === 0 ? 'Not started' : value === totalChapters ? 'Finished! 🎉' : `Through chapter ${value}`}
          </span>
          <button
            className={`${styles.btn} ${saved ? styles.saved : ''}`}
            onClick={handleUpdate}
            disabled={saving}
          >
            {saved ? 'Saved ✓' : saving ? 'Saving…' : 'Update Progress'}
          </button>
        </div>
      </div>

      <div className={styles.bookCard}>
        <div className={styles.bookCover}>
          <div className={styles.bookCoverPlaceholder}>
            <span>📖</span>
          </div>
        </div>
        <div className={styles.bookInfo}>
          <div className={styles.bookTitle}>Designing Data-Intensive Applications</div>
          <div className={styles.bookAuthor}>Martin Kleppmann (Author)</div>
          <div className={styles.bookChapters}>{totalChapters} chapters</div>
        </div>
      </div>
    </div>
  )
}
