import { useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { LockScreen } from './LockScreen';
import styles from './PhoneButtons.module.css';
import { PowerOffMenu } from './PowerOffMenu';

type Mode = 'on' | 'sleep' | 'menu' | 'off' | 'boot';

const LONG_PRESS_MS = 900;
const BOOT_MS = 2200;
const VOLUME_SHOWN_MS = 1200;

const clickSound = () => {
  click(1500, 0.03, 0.7);
  tone(170, 80, 0.04, 0.3);
};

export function PhoneButtons({ hint, hit, say }: PanelProps) {
  const [mode, setMode, getMode] = useLiveState<Mode>('on');
  const [volume, setVolume, getVolume] = useLiveState(50);
  const [showVolume, setShowVolume] = useState(false);
  /** 電源を切る画面を開いた回数。key に使い、開くたびに作り直す */
  const [menuCount, setMenuCount] = useState(0);
  const after = useTimers();
  const wasLongPress = useRef(false);
  const cancelLongPress = useRef<() => void>(undefined);
  const cancelHideVolume = useRef<() => void>(undefined);

  const handleLongPress = () => {
    wasLongPress.current = true;
    if (getMode() === 'off') {
      setMode('boot');
      say('起動しています');
      after(BOOT_MS, () => {
        setMode('on');
        say('おかえりなさい');
      });
    } else {
      setMenuCount((n) => n + 1);
      setMode('menu');
      say('右へスライドすると電源が切れます');
    }
  };

  const handleShortPress = () => {
    switch (getMode()) {
      case 'on':
        setMode('sleep');
        click(3000, 0.06, 0.4);
        say('画面を消しました');
        break;
      case 'sleep':
      case 'menu':
        setMode('on');
        say(hint);
        break;
      case 'off':
        say('電源が切れています。長押しで起動');
        break;
    }
  };

  const handlePowerDown = () => {
    clickSound();
    wasLongPress.current = false;
    cancelLongPress.current?.();
    if (getMode() !== 'boot') cancelLongPress.current = after(LONG_PRESS_MS, handleLongPress);
  };

  const handlePowerUp = (completed: boolean) => {
    cancelLongPress.current?.();
    click(2600, 0.02, 0.35);
    if (!completed) return;
    hit(wasLongPress.current ? '電源（長押し）' : '電源');
    if (!wasLongPress.current) handleShortPress();
  };

  const changeVolume = (delta: number) => {
    clickSound();
    hit(delta > 0 ? '音量を上げる' : '音量を下げる');
    if (getMode() !== 'on') return;
    setVolume(Math.max(0, Math.min(100, getVolume() + delta)));
    setShowVolume(true);
    cancelHideVolume.current?.();
    cancelHideVolume.current = after(VOLUME_SHOWN_MS, () => setShowVolume(false));
    say(`音量 ${getVolume()}%`);
  };

  /** 画面を重ねておき、いまのものだけを見せる。sleep と off はどれも出さず、真っ暗にする */
  const layer = (target: Mode) => ({
    className: styles.layer,
    'data-show': mode === target || undefined,
  });

  return (
    <div className={styles.phone}>
      <PressButton
        className={`${styles.button} ${styles.power}`}
        aria-label="電源（サイドボタン）"
        onDown={handlePowerDown}
        onUp={handlePowerUp}
      />
      <PressButton
        className={`${styles.button} ${styles.volumeUp}`}
        aria-label="音量を上げる"
        onDown={() => changeVolume(10)}
      />
      <PressButton
        className={`${styles.button} ${styles.volumeDown}`}
        aria-label="音量を下げる"
        onDown={() => changeVolume(-10)}
      />
      <div className={styles.body} />
      <div className={styles.screen}>
        <span className={styles.island} />
        <div {...layer('on')}>
          <LockScreen volume={volume} showVolume={showVolume} />
        </div>
        <div {...layer('menu')}>
          <PowerOffMenu
            key={menuCount}
            onPowerOff={() => {
              setMode('off');
              say('電源を切りました。長押しで起動');
            }}
            onCancel={() => {
              setMode('on');
              say(hint);
            }}
          />
        </div>
        <div {...layer('boot')}>
          <i className={styles.spinner} />
        </div>
      </div>
    </div>
  );
}
