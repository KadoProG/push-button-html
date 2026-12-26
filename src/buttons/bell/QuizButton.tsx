import { PressButton } from '../../components/PressButton';
import styles from './QuizButton.module.css';
import type { BellProps } from './types';

/** クイズ番組の早押し機。押すと、後ろから札が立つ */
export function QuizButton({ ringing, onPress }: BellProps) {
  return (
    <div className={styles.quiz} data-ringing={ringing || undefined}>
      <div className={styles.sign}>
        <i />
      </div>
      <div className={styles.box}>
        <PressButton className={styles.button} aria-label="早押しボタン" onDown={onPress}>
          <span className={styles.cap} />
        </PressButton>
      </div>
    </div>
  );
}
