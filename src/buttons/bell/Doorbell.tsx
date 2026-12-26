import { PressButton } from '../../components/PressButton';
import styles from './Doorbell.module.css';
import type { BellProps } from './types';

/** 玄関のカメラ付きインターホン。押すと、ランプが灯る */
export function Doorbell({ ringing, onPress }: BellProps) {
  return (
    <div className={styles.plate}>
      <span className={styles.camera} />
      <span className={styles.speaker} />
      <PressButton className={styles.button} aria-label="チャイム" onDown={onPress}>
        <span className={styles.cap}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4v11.2a3.4 3.4 0 1 0 2 3.1V8h6V4z" />
          </svg>
        </span>
      </PressButton>
      <i className={styles.lamp} data-on={ringing || undefined} />
    </div>
  );
}
