import React from 'react'
import styles from './Discussion.module.css'

export default function Discussion() {
  return (
    <div className={styles.container}>
      <div className={styles.placeholder}>
        <span className={styles.icon}>💬</span>
        <h3>Discussion</h3>
        <p>Coming soon — discuss chapters with your book club!</p>
      </div>
    </div>
  )
}
