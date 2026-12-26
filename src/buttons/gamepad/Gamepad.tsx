import { useRef, useState, type CSSProperties } from 'react';
import { PressButton } from '../../components/PressButton';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import { tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import layout from './Gamepad.module.css';
import { GAMEPAD_OPTIONS } from './options';
import { DIRECTIONS, SECRET, TYPES, type GamepadType, type Key } from './types';

/** 画面に残す入力の数 */
const LOG_LENGTH = SECRET.length;
/** この間隔（ミリ秒）より短ければ、連打とみなす */
const COMBO_GAP = 450;
const SECRET_SHOWN_MS = 3000;

/** 続けて押した回数を数える。間が空いたら1に戻る */
function countCombo(combo: { count: number; last: number }) {
  const now = performance.now();
  combo.count = now - combo.last < COMBO_GAP ? combo.count + 1 : 1;
  combo.last = now;
  return combo.count;
}

function Pad({ type, hint, hit }: PanelProps & { type: GamepadType }) {
  const [log, setLog] = useState<string[]>([]);
  const [secret, setSecret] = useState(false);
  const combo = useRef({ count: 0, last: -Infinity });
  const after = useTimers();
  const s = type.styles;

  const press = (key: Key) => {
    const next = [...log, key.label].slice(-LOG_LENGTH);
    setLog(next);

    const count = countCombo(combo.current);

    if (SECRET.every((label, i) => next[i] === label)) {
      setLog([]);
      setSecret(true);
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.12, 0.12, 'square', 0.1 + i * 0.09));
      after(SECRET_SHOWN_MS, () => setSecret(false));
      hit(key.label, '隠しコマンド成功！ 残りが30になりました');
    } else if (count >= 5) {
      hit(key.label, `${count} 連打！`);
    } else {
      hit(key.label, hint);
    }
  };

  const button = (key: Key, className: string, sound: () => void) => (
    <PressButton
      key={key.label}
      className={`${className} ${key.place ? layout[key.place] : ''}`}
      style={{ '--color': key.color } as CSSProperties}
      aria-label={key.name}
      onDown={() => {
        sound();
        press(key);
      }}
    >
      <span className={s.cap}>
        <b>{key.label}</b>
      </span>
    </PressButton>
  );

  return (
    <div className={layout.pad}>
      <output className={layout.screen} aria-live="off" data-secret={secret || undefined}>
        {secret ? <b>★ SECRET ★</b> : log.map((label, i) => <b key={i}>{label}</b>)}
      </output>
      <div className={s.body}>
        {type.hasDpad && (
          <div className={`${layout.cross} ${s.dpad}`}>
            {DIRECTIONS.map((key, i) => button(key, s.dir, () => type.softSound(i)))}
            <span className={`${s.dir} ${layout.center}`} />
          </div>
        )}
        <div className={s.menu}>
          {type.menu.map((key, i) => button(key, s.menuButton, () => type.softSound(i)))}
        </div>
        <div className={s.face}>
          {type.face.map((key, i) => button(key, s.faceButton, () => type.faceSound(i)))}
        </div>
      </div>
    </div>
  );
}

export function Gamepad(props: PanelProps) {
  const { type } = readOptions(GAMEPAD_OPTIONS, props.options);
  // タイプを変えたら、入力の表示を消して作り直す
  return <Pad key={type} type={TYPES[type]} {...props} />;
}
