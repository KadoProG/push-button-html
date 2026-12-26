import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { AndroidPowerMenu } from './AndroidPowerMenu';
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

/** 待ち受け画面の下に出す案内 */
const LOCK_NOTES = { none: undefined, button: 'ホームボタンを押して開く', nav: '○ を押して開く' };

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

  // 機種によって電源の場所が違うので、最初のひとことを出し直す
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
      say(
        type.powerMenu === 'slider'
          ? '右へスライドすると電源が切れます'
          : '「電源を切る」か「再起動」を選べます',
      );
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

  /** 「戻る」と「履歴」。開けるアプリが無いので、ひとことだけ返す */
  const handleNav = (label: string, message: string) => {
    type.homeSound();
    hit(label, getMode() === 'off' ? '電源が切れています' : message);
    if (getMode() === 'menu') setMode('lock');
  };

  const powerOff = () => {
    setMode('off');
    say('電源を切りました。長押しで起動');
  };
  const cancelMenu = () => {
    setMode('lock');
    say(hint);
  };
  const restart = () => {
    setMode('boot');
    say('再起動しています');
    after(BOOT_MS, () => {
      setMode('lock');
      say('おかえりなさい');
    });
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
      {/* Android の音量ボタンは、上下がつながった1本。押した側へ傾く */}
      {s.rocker && <span className={s.rocker} />}
      <div className={s.body} />
      <div className={`${layout.screen} ${s.screen}`}>
        <div {...layer('lock')}>
          <LockScreen note={LOCK_NOTES[type.homeKind]} />
        </div>
        <div {...layer('home')}>
          <HomeScreen />
        </div>
        <div {...layer('menu')}>
          {type.powerMenu === 'slider' ? (
            <PowerOffMenu key={menuCount} onPowerOff={powerOff} onCancel={cancelMenu} />
          ) : (
            <AndroidPowerMenu onPowerOff={powerOff} onRestart={restart} onCancel={cancelMenu} />
          )}
        </div>
        <div {...layer('boot')}>
          <i className={layout.spinner} />
        </div>
        <span className={layout.volume} data-show={showVolume || undefined}>
          <i style={{ height: `${volume}%` }} />
        </span>
      </div>
      {/* 画面の上の黒い島やカメラの穴。縁のある機種では受話口 */}
      <span className={s.notch} />
      {type.homeKind === 'button' && (
        <PressButton className={s.home} aria-label="ホームボタン" onDown={handleHome} />
      )}
      {type.homeKind === 'nav' && (
        <div className={s.nav}>
          <PressButton
            className={s.navButton}
            aria-label="戻る"
            onDown={() => handleNav('戻る', '戻る先がありません')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 5 7 12l9 7z" />
            </svg>
          </PressButton>
          <PressButton className={s.navButton} aria-label="ホームボタン" onDown={handleHome}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="7" />
            </svg>
          </PressButton>
          <PressButton
            className={s.navButton}
            aria-label="履歴"
            onDown={() => handleNav('履歴', '最近使ったアプリはありません')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6" y="6" width="12" height="12" rx="1" />
            </svg>
          </PressButton>
        </div>
      )}
    </div>
  );
}

export function PhoneButtons(props: PanelProps) {
  const { type, color } = readOptions(PHONE_OPTIONS, props.options);
  // 機種を変えたら、電源の入った状態から作り直す
  return <Phone key={type} type={TYPES[type]} color={color} {...props} />;
}
