import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const formatDate = (date) => {
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
  };

  return (
    <header className={styles.header}>
      <div className={styles.brandContainer}>
        <div className={styles.logoWrapper}>
          <div className={styles.logoPulse}></div>
          <svg className={styles.logoIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2V4M12 20V22M4 12H2M22 12H20M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66M6.34 4.93L4.93 6.34M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className={styles.brandText}>
          <h1 className={styles.title}>Nusantara Weather</h1>
          <p className={styles.subtitle}>Dashboard Cuaca Modern Indonesia</p>
        </div>
      </div>

      <div className={styles.metaContainer}>
        <div className={styles.timeBadge}>
          <span className={styles.dateText}>{formatDate(currentTime)}</span>
          <span className={styles.divider}>|</span>
          <span className={styles.timeText}>{formatTime(currentTime)}</span>
        </div>
        <div className={styles.statusBadge}>
          <span className={styles.statusDot}></span>
          <span className={styles.statusText}>Live Data</span>
        </div>
      </div>
    </header>
  );
}
