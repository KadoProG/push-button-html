import { useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './EmergencyStop.module.css';

/** 工場の機械に付いた、きのこ形の非常停止ボタン。押すと沈んだままになり、回すと戻る */
export function EmergencyStop({ hit }: PanelProps) {
  const [stopped, setStopped] = useState(false);

  const handleDown = () => {
    if (stopped) {
      click(1500, 0.04, 0.7);
      tone(300, 600, 0.12, 0.12);
      hit('非常停止（解除）', '矢印の向きに回して、解除しました。運転を再開します');
    } else {
      click(400, 0.08, 1);
      tone(110, 45, 0.18, 0.7);
      tone(240, 60, 0.9, 0.12, 'sawtooth', 0.05);
      hit('非常停止', '機械が止まりました。回すと解除できます');
    }
    setStopped(!stopped);
  };

  return (
    <div className={styles.estop}>
      <output className={styles.status} data-stopped={stopped || undefined}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.5 3.5-.1-1.3 2-1.5-2-3.4-2.3 1a8 8 0 0 0-2.2-1.3L15.500 3h-4l-.4 2.500a8 8 0 0 0-2.200 1.300l-2.300-1-2 3.400 2 1.500a8 8 0 0 0 0 2.600l-2 1.500 2 3.400 2.300-1a8 8 0 0 0 2.200 1.300l.4 2.500h4l.4-2.500a8 8 0 0 0 2.200-1.300l2.300 1 2-3.400-2-1.500z" />
        </svg>
        <b>{stopped ? '停止中' : '運転中'}</b>
        <i />
      </output>
      <div className={styles.box}>
        <b className={styles.title}>非常停止</b>
        <PressButton
          className={styles.button}
          aria-label={stopped ? '非常停止を解除する' : '非常停止'}
          lit={stopped}
          onDown={handleDown}
        >
          <span className={styles.head}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M10 24a14 14 0 0 1 24-9.800M38 24a14 14 0 0 1-24 9.800" />
              <path d="M34 7v8h-8M14 41v-8h8" />
            </svg>
          </span>
        </PressButton>
      </div>
    </div>
  );
}
