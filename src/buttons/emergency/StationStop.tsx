import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './StationStop.module.css';

const ALARM_MS = 3600;

/** 高い音と低い音を交互に鳴らす警報 */
function alarm() {
  for (let i = 0; i < ALARM_MS / 300; i++) {
    const pitch = i % 2 ? 660 : 880;
    tone(pitch, pitch, 0.28, 0.12, 'square', i * 0.3);
  }
}

/** 駅のホームにある非常停止ボタン。押すと警報が鳴り、ランプが回る */
export function StationStop({ hint, hit, say }: PanelProps) {
  const [active, setActive, isActive] = useLiveState(false);
  const after = useTimers();

  const handleDown = () => {
    click(600, 0.06, 0.9);
    tone(160, 70, 0.1, 0.5);
    if (isActive()) {
      hit('非常停止ボタン', 'もう電車は止まっています');
      return;
    }
    setActive(true);
    alarm();
    hit('非常停止ボタン', '電車を止めました。駅員さんが向かっています');
    after(ALARM_MS, () => {
      setActive(false);
      say(hint);
    });
  };

  return (
    <div className={styles.station} data-active={active || undefined}>
      <i className={styles.lamp} />
      <div className={styles.plate}>
        <b className={styles.title}>非常停止ボタン</b>
        <PressButton className={styles.button} aria-label="非常停止ボタン" onDown={handleDown}>
          <span className={styles.cap} />
        </PressButton>
        <small className={styles.note}>
          線路に人が落ちたときなど
          <br />
          危険なときに押してください
        </small>
      </div>
    </div>
  );
}
