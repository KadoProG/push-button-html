import { useRef } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './FireAlarm.module.css';

/** これより長く押しつづけると、鳴る（ミリ秒） */
const HARD_PRESS_MS = 500;
const RING_MS = 3200;
const RESTORE_MS = 2500;

/** ベルを続けて叩く、ジリリリという音 */
function ringBell() {
  for (let i = 0; i < RING_MS / 70; i++) tone(2100, 2000, 0.05, 0.1, 'square', i * 0.07);
}

/** 火災報知器の発信機。軽く押しただけでは鳴らず、強く押しこむと鳴る */
export function FireAlarm({ hint, hit, say }: PanelProps) {
  /** ready: 押せる / ringing: 鳴っている / pushed: 押しこまれたまま、戻るのを待つ */
  const [state, setState, getState] = useLiveState<'ready' | 'ringing' | 'pushed'>('ready');
  const after = useTimers();
  const cancelHardPress = useRef<() => void>(undefined);
  const wasHard = useRef(false);

  const handleDown = () => {
    click(700, 0.05, 0.8);
    wasHard.current = false;
    if (getState() !== 'ready') return;
    cancelHardPress.current = after(HARD_PRESS_MS, () => {
      wasHard.current = true;
      setState('ringing');
      click(300, 0.1, 1);
      ringBell();
      say('ジリリリリリ！ 火事です、火事です');
      after(RING_MS, () => {
        setState('pushed');
        say('ベルが止まりました。係の人が元に戻しています');
      });
      after(RING_MS + RESTORE_MS, () => {
        setState('ready');
        say(hint);
      });
    });
  };

  const handleUp = (completed: boolean) => {
    cancelHardPress.current?.();
    if (!completed) return;
    if (wasHard.current) hit('強く押す');
    else hit('強く押す', getState() === 'ready' ? 'もっと強く、押しつづけてください' : '元に戻るまでお待ちください');
  };

  return (
    <div className={styles.alarm} data-state={state}>
      <i className={styles.lamp} />
      <div className={styles.box}>
        <b className={styles.title}>火災報知機</b>
        <PressButton
          className={styles.button}
          aria-label="強く押す"
          lit={state !== 'ready'}
          onDown={handleDown}
          onUp={handleUp}
        >
          <span className={styles.cover}>
            <b>
              強く
              <br />
              押す
            </b>
          </span>
        </PressButton>
      </div>
    </div>
  );
}
