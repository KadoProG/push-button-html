import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { HomeScreen } from './HomeScreen';
import { LockScreen } from './LockScreen';
import { PHONE_OPTIONS } from './options';
import layout from './PhoneButtons.module.css';
import { PowerOffMenu } from './PowerOffMenu';
import { TYPES, type PhoneType } from './types';

/** lock: 待ち受け / home: ホーム画面 / sleep: 画面が消えている / menu: 電源を切る画面 */
type Mode = 'lock' | 'home' | 'sleep' | 'menu' | 'off' | 'boot';

const LONG_PRESS_MS = 900;
const BOOT_MS = 2200;
const VOLUME_SHOWN_MS = 1200;

const clickSound = () => {
  click(1500, 0.03, 0.7);
  tone(170, 80, 0.04, 0.3);
};

type Props = PanelProps & { type: PhoneType; color: string };

function Phone({ type, color, hit, say }: Props) {
  const [mode, setMode, getMode] = useLiveState<Mode>('lock');
  const [volume, setVolume, getVolume] = useLiveState(50);
  const [showVolume, setShowVolume] = useState(false);
  /** 電源を切る画面を開いた回数。key に使い、開くたびに作り直す */
  const [menuCount, setMenuCount] = useState(0);
  const after = useTimers();
  const wasLongPress = useRef(false);
  const cancelLongPress = useRef<() => void>(undefined);
  const cancelHideVolume = useRef<() => void>(undefined);
  const s = type.styles;
  const hint = `${type.powerPlace}を押す。長押しで電源オフ`;

  // 世代によって電源の場所が違うので、最初のひとことを出し直す
  useEffect(() => say(hint), [say, hint]);

  const handleLongPress = () => {
    wasLongPress.current = true;
    if (getMode() === 'off') {
      setMode('boot');
      say('起動しています');
      after(BOOT_MS, () => {
        setMode('lock');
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
      case 'lock':
      case 'home':
        setMode('sleep');
        click(3000, 0.06, 0.4);
        say('画面を消しました');
        break;
      case 'sleep':
      case 'menu':
        setMode('lock');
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

  const handleHome = () => {
    type.homeSound();
    const messages: Record<Mode, string> = {
      lock: 'ホーム画面を開きました',
      home: 'ここがホーム画面です',
      sleep: '画面をつけました',
      menu: hint,
      off: `電源が切れています。${type.powerPlace}を長押しで起動`,
      boot: '起動しています',
    };
    const current = getMode();
    hit('ホームボタン', messages[current]);
    if (current === 'lock') setMode('home');
    else if (current === 'sleep' || current === 'menu') setMode('lock');
  };

  const changeVolume = (delta: number) => {
    clickSound();
    hit(delta > 0 ? '音量を上げる' : '音量を下げる');
    if (getMode() !== 'lock' && getMode() !== 'home') return;
    setVolume(Math.max(0, Math.min(100, getVolume() + delta)));
    setShowVolume(true);
    cancelHideVolume.current?.();
    cancelHideVolume.current = after(VOLUME_SHOWN_MS, () => setShowVolume(false));
    say(`音量 ${getVolume()}%`);
  };

  /** 画面を重ねておき、いまのものだけを見せる。sleep と off はどれも出さず、真っ暗にする */
  const layer = (target: Mode) => ({
    className: layout.layer,
    'data-show': mode === target || undefined,
  });

  return (
    <div className={`${layout.phone} ${s.phone}`} data-color={color}>
      <PressButton
        className={`${s.button} ${s.power}`}
        aria-label="電源"
        onDown={handlePowerDown}
        onUp={handlePowerUp}
      />
      <PressButton
        className={`${s.button} ${s.volumeUp}`}
        aria-label="音量を上げる"
        onDown={() => changeVolume(10)}
      />
      <PressButton
        className={`${s.button} ${s.volumeDown}`}
        aria-label="音量を下げる"
        onDown={() => changeVolume(-10)}
      />
      <div className={s.body} />
      <div className={`${layout.screen} ${s.screen}`}>
        <div {...layer('lock')}>
          <LockScreen note={type.hasHomeButton ? 'ホームボタンを押して開く' : undefined} />
        </div>
        <div {...layer('home')}>
          <HomeScreen />
        </div>
        <div {...layer('menu')}>
          <PowerOffMenu
            key={menuCount}
            onPowerOff={() => {
              setMode('off');
              say('電源を切りました。長押しで起動');
            }}
            onCancel={() => {
              setMode('lock');
              say(hint);
            }}
          />
        </div>
        <div {...layer('boot')}>
          <i className={layout.spinner} />
        </div>
        <span className={layout.volume} data-show={showVolume || undefined}>
          <i style={{ height: `${volume}%` }} />
        </span>
      </div>
      {/* 最新では画面の上の黒い島、それ以外では受話口 */}
      <span className={s.notch} />
      {type.hasHomeButton && (
        <PressButton className={s.home} aria-label="ホームボタン" onDown={handleHome} />
      )}
    </div>
  );
}

export function PhoneButtons(props: PanelProps) {
  const { type, color } = readOptions(PHONE_OPTIONS, props.options);
  // 世代を変えたら、電源の入った状態から作り直す
  return <Phone key={type} type={TYPES[type]} color={color} {...props} />;
}
