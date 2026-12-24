import { PANELS } from '../panels';
import styles from './Controls.module.css';
import { Tabs } from './Tabs';

type Props = {
  index: number;
  settled: number;
  count: number;
  message: string;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
};

/** 画面下の操作部。前後の矢印、押した回数、ひとこと、種類タブ */
export function Controls({ index, settled, count, message, onStep, onSelect }: Props) {
  return (
    <footer className={styles.controls}>
      <div className={styles.nav}>
        <button
          className={styles.arrow}
          aria-label="前のボタンへ"
          disabled={index === 0}
          onClick={() => onStep(-1)}
        >
          <svg viewBox="0 0 24 24">
            <path d="M15 4 7 12l8 8" />
          </svg>
        </button>
        <div>
          <span className={`display ${styles.count}`}>{count.toLocaleString('ja-JP')}</span>
          <span className={styles.message} aria-live="polite">
            {message}
          </span>
        </div>
        <button
          className={styles.arrow}
          aria-label="次のボタンへ"
          disabled={index === PANELS.length - 1}
          onClick={() => onStep(1)}
        >
          <svg viewBox="0 0 24 24">
            <path d="m9 4 8 8-8 8" />
          </svg>
        </button>
      </div>
      <Tabs index={index} settled={settled} onSelect={onSelect} />
    </footer>
  );
}
