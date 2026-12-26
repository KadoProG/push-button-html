import { PressButton } from '../../components/PressButton';
import type { ToiletControls } from './controls';
import styles from './FlushValve.module.css';

/** 公共のトイレにある、配管に付いた押しボタン。押すと、決まった量だけ流れる */
export function FlushValve({ onFlush }: ToiletControls) {
  return (
    <div className={styles.valve}>
      <PressButton
        className={styles.body}
        aria-label="フラッシュバルブ"
        onDown={() => onFlush('big', 'フラッシュバルブ')}
      >
        <span className={styles.cap} />
      </PressButton>
      <b className={styles.plate}>使用後はボタンを押して下さい</b>
    </div>
  );
}
