import { useState } from 'react';
import { setSoundEnabled } from '../lib/sound';
import styles from './Header.module.css';

export function Header() {
  const [sound, setSound] = useState(true);
  const toggle = () => {
    setSoundEnabled(!sound);
    setSound(!sound);
  };

  return (
    <header className={styles.header}>
      <h1 className={`display ${styles.title}`}>押したくなるボタン</h1>
      <button className={styles.sound} aria-pressed={sound} onClick={toggle}>
        {sound ? '音 オン' : '音 オフ'}
      </button>
    </header>
  );
}
