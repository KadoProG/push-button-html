import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './CrossingButton.module.css';
import { TrafficLight, type Light } from './TrafficLight';

/** idle: 押されるのを待つ → waiting: 青になるのを待つ → go: 青 → blink: 点滅 → idle */
type Phase = 'idle' | 'waiting' | 'go' | 'blink';

const LIGHTS: Record<Phase, Light> = { idle: 'stop', waiting: 'stop', go: 'go', blink: 'blink' };
const DISPLAY: Record<Phase, string> = {
  idle: 'おしてください',
  waiting: 'おまちください',
  go: '',
  blink: '',
};

const WAIT_MS = 3000;
const GO_MS = 4600;
const BLINK_MS = 2500;

export function CrossingButton({ hint, hit, say, isActive }: PanelProps) {
  const [phase, setPhase, getPhase] = useLiveState<Phase>('idle');
  const after = useTimers();

  /** 青の間に4回鳴る「カッコー」 */
  const cuckoo = () => {
    for (let i = 0; i < 4; i++) {
      after(i * 1100, () => {
        if (!isActive()) return;
        tone(784, 784, 0.16, 0.2);
        tone(622, 622, 0.32, 0.2, 'sine', 0.22);
      });
    }
  };

  const startCycle = () => {
    setPhase('waiting');
    after(WAIT_MS, () => {
      setPhase('go');
      say('青になりました');
      cuckoo();
    });
    after(WAIT_MS + GO_MS, () => {
      setPhase('blink');
      say('点滅したら、無理に渡らない');
    });
    after(WAIT_MS + GO_MS + BLINK_MS, () => {
      setPhase('idle');
      say(hint);
    });
  };

  const push = () => {
    click(800, 0.05, 0.8);
    tone(180, 80, 0.07, 0.4);
    switch (getPhase()) {
      case 'idle':
        tone(1760, 1760, 0.08, 0.15, 'square', 0.08);
        hit('押ボタン', 'もうすぐ青になります');
        startCycle();
        break;
      case 'waiting':
        hit('押ボタン', '連打しても早くなりません');
        break;
      default:
        hit('押ボタン', 'いま渡れます');
    }
  };

  return (
    <div className={styles.crossing}>
      <TrafficLight light={LIGHTS[phase]} />
      <div className={styles.box}>
        <b className={styles.title}>歩行者用押ボタン</b>
        <output className={styles.display}>
          <b>{DISPLAY[phase]}</b>
        </output>
        <PressButton className={styles.button} aria-label="押ボタン" onDown={push}>
          <span />
        </PressButton>
      </div>
    </div>
  );
}
