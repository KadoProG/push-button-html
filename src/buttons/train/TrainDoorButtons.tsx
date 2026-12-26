import { useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { bell, click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { Scenery } from './Scenery';
import styles from './TrainDoorButtons.module.css';

type Action = 'open' | 'close';

const ACTIONS = {
  open: {
    chime: [1319, 1047, 1319, 1047],
    already: 'もう開いています',
    moving: 'ドアが開きます',
    done: '海の見える駅です。寒いので閉めましょう',
  },
  close: {
    chime: [1047, 1319, 1047, 1319],
    already: 'もう閉まっています',
    moving: 'ドアが閉まります',
    done: 'ご協力ありがとうございます',
  },
} satisfies Record<Action, unknown>;

const DOOR_MS = 1600;

export function TrainDoorButtons({ hit, say, isActive }: PanelProps) {
  const [door, setDoor, getDoor] = useLiveState<Action>('close');
  const [lit, setLit] = useState<Action | null>(null);
  const after = useTimers();
  const cancel = useRef<() => void>(undefined);

  const push = (action: Action) => {
    click(900, 0.05, 0.7);
    tone(240, 110, 0.06, 0.3);
    hit(action === 'open' ? 'あける' : 'しめる');

    const { chime, already, moving, done } = ACTIONS[action];
    if (getDoor() === action) {
      say(already);
      return;
    }
    cancel.current?.();
    setDoor(action);
    setLit(action);
    say(moving);
    chime.forEach((note, i) => bell(note, 0.08 + i * 0.24, 0.4));
    cancel.current = after(DOOR_MS, () => {
      setLit(null);
      if (isActive()) tone(120, 50, 0.14, 0.4);
      say(done);
    });
  };

  return (
    <div className={styles.train}>
      <div className={styles.doorway} data-open={door === 'open' || undefined}>
        <Scenery className={styles.scenery} />
        <div className={`${styles.leaf} ${styles.left}`} />
        <div className={`${styles.leaf} ${styles.right}`} />
      </div>
      <div className={styles.panel}>
        <b className={styles.title}>ドア</b>
        <PressButton
          className={`${styles.button} ${styles.green}`}
          lit={lit === 'open'}
          onDown={() => push('open')}
        >
          <i>
            <u>
              <svg viewBox="0 0 40 24">
                <path d="M16 2v20L2 12zM24 2v20l14-10z" />
              </svg>
            </u>
          </i>
          <b>あける</b>
        </PressButton>
        <PressButton
          className={`${styles.button} ${styles.red}`}
          lit={lit === 'close'}
          onDown={() => push('close')}
        >
          <i>
            <u>
              <svg viewBox="0 0 40 24">
                <path d="M2 2v20l14-10zM38 2v20L24 12z" />
              </svg>
            </u>
          </i>
          <b>しめる</b>
        </PressButton>
      </div>
    </div>
  );
}
