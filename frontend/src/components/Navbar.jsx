import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>📚</span>
        <span className={styles.brandName}>Book Club</span>
      </div>
      <div className={styles.user}>
        <div className={styles.avatar}>
          {user?.avatarUrl
            ? <img src={user.avatarUrl} alt={user.displayName} />
            : <span>{(user?.displayName || user?.username || '?')[0].toUpperCase()}</span>
          }
        </div>
        <span className={styles.displayName}>{user?.displayName || user?.username}</span>
        <button className={styles.logoutBtn} onClick={logout}>Sign out</button>
      </div>
    </nav>
  )
}
