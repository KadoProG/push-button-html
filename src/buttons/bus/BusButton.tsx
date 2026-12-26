import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { bell, click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './BusButton.module.css';

const NEXT_STOP_MS = 7000;

export function BusButton({ hit, say }: PanelProps) {
  const [lit, setLit, isLit] = useLiveState(false);
  const after = useTimers();

  const push = () => {
    click(700, 0.05, 0.8);
    tone(200, 80, 0.07, 0.4);
    if (isLit()) {
      hit('降車ボタン', 'もう光っています。大丈夫、止まります');
      return;
    }
    setLit(true);
    bell(1319, 0.06, 0.7);
    bell(1047, 0.42, 1.4);
    hit('降車ボタン', '次、とまります');
    after(NEXT_STOP_MS, () => {
      setLit(false);
      say('停留所に着きました。次も押せます');
    });
  };

  return (
    <div className={styles.pole}>
      <div className={styles.box}>
        <output className={styles.lamp} data-lit={lit || undefined}>
          <b className="display">とまります</b>
        </output>
        <PressButton className={styles.button} onDown={push}>
          <span>
            <b>
              お降りの方は
              <br />
              このボタンを
              <br />
              押してください
            </b>
          </span>
        </PressButton>
      </div>
    </div>
  );
}
