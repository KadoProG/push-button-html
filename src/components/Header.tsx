import { useState, type Ref } from 'react';
import { setSoundEnabled } from '../lib/sound';
import styles from './Header.module.css';

type Props = {
  historyOpen: boolean;
  historyButtonRef: Ref<HTMLButtonElement>;
  onToggleHistory: () => void;
};

export function Header({ historyOpen, historyButtonRef, onToggleHistory }: Props) {
  const [sound, setSound] = useState(true);
  const toggleSound = () => {
    setSoundEnabled(!sound);
    setSound(!sound);
  };

  return (
    <header className={styles.header}>
      <h1 className={`display ${styles.title}`}>押したくなるボタン</h1>
      <div className={styles.actions}>
        <button className={styles.pill} aria-pressed={sound} onClick={toggleSound}>
          {sound ? '音 オン' : '音 オフ'}
        </button>
        <button
          ref={historyButtonRef}
          className={styles.icon}
          aria-label="押した履歴"
          aria-expanded={historyOpen}
          onClick={onToggleHistory}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h10" />
          </svg>
        </button>
      </div>
    </header>
  );
}
