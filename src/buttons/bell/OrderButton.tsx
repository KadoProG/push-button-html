import { PressButton } from '../../components/PressButton';
import styles from './OrderButton.module.css';
import type { BellProps } from './types';

/** ファミレスのテーブルにある呼び出しボタンと、壁の表示器 */
export function OrderButton({ ringing, onPress }: BellProps) {
  return (
    <div className={styles.order}>
      <output className={styles.board} data-on={ringing || undefined}>
        <small>テーブル</small>
        <b>12</b>
      </output>
      <div className={styles.base}>
        <PressButton className={styles.button} aria-label="呼び出しボタン" onDown={onPress}>
          <span className={styles.cap}>
            <b>呼出</b>
          </span>
        </PressButton>
      </div>
    </div>
  );
}
