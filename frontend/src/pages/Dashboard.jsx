import React, { useState, useEffect, useCallback } from 'react'
import Navbar from '../components/Navbar'
import ProgressLeaderboard from '../components/ProgressLeaderboard'
import ProgressUpdater from '../components/ProgressUpdater'
import Discussion from '../components/Discussion'
import { getLeaderboard, getMyProgress } from '../services/api'
import { useAuth } from '../contexts/AuthContext'
import styles from './Dashboard.module.css'

const BOOK_ID = 1
const TOTAL_CHAPTERS = 12

export default function Dashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('leaderboard')
  const [leaderboard, setLeaderboard] = useState([])
  const [myProgress, setMyProgress] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const [boardRes, myRes] = await Promise.all([
        getLeaderboard(BOOK_ID),
        getMyProgress(BOOK_ID),
      ])
      setLeaderboard(boardRes.data)
      setMyProgress(myRes.data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleProgressUpdated = (updated) => {
    setMyProgress(updated)
    setLeaderboard(prev => {
      const exists = prev.find(e => e.userId === updated.userId)
      if (exists) {
        return prev
          .map(e => e.userId === updated.userId ? updated : e)
          .sort((a, b) => b.currentChapter - a.currentChapter)
      }
      return [...prev, updated].sort((a, b) => b.currentChapter - a.currentChapter)
    })
  }

  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Dashboard</h1>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'leaderboard' ? styles.active : ''}`}
            onClick={() => setTab('leaderboard')}
          >
            Progress Leaderboard
          </button>
          <button
            className={`${styles.tab} ${tab === 'discussion' ? styles.active : ''}`}
            onClick={() => setTab('discussion')}
          >
            Discussion
          </button>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading…</div>
        ) : tab === 'leaderboard' ? (
          <div className={styles.content}>
            <ProgressLeaderboard
              leaderboard={leaderboard}
              currentUserId={user?.id}
              totalChapters={TOTAL_CHAPTERS}
            />
            <ProgressUpdater
              bookId={BOOK_ID}
              totalChapters={TOTAL_CHAPTERS}
              currentChapter={myProgress?.currentChapter ?? 0}
              onUpdated={handleProgressUpdated}
            />
          </div>
        ) : (
          <div className={styles.content}>
            <Discussion />
          </div>
        )}
      </main>
    </div>
  )
}
