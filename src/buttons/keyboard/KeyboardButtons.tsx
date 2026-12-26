import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import type { PressHandle } from '../../hooks/usePress';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { KEYBOARD_OPTIONS } from './options';
import { TYPES } from './types';

const KEYS = [...'QWERTASDFG', ' ', 'Enter'];
const MAX_LENGTH = 18;

export function KeyboardButtons({ hint, options, hit, isActive }: PanelProps) {
  const type = TYPES[readOptions(KEYBOARD_OPTIONS, options).type];
  const s = type.styles;
  const [text, setText] = useState('');
  const handles = useRef(new Map<string, PressHandle>());

  // 手元のキーと画面のキーを連動させる
  useEffect(() => {
    const keys = handles.current;
    // かな入力中は e.key が変わるので、キーの位置（e.code）でも探す
    const find = (e: KeyboardEvent) =>
      keys.get(e.key.toUpperCase()) ?? keys.get(e.code.replace('Key', '').toUpperCase());

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isActive() || e.metaKey || e.ctrlKey || e.altKey) return;
      // ほかのボタンを選んでいるときのスペースと Enter は、そのボタンを押す操作に使う
      const onButton = e.target instanceof Element && e.target.closest('button');
      if ((e.key === ' ' || e.key === 'Enter') && onButton) return;
      if (e.key === 'Backspace') {
        setText((t) => t.slice(0, -1));
        return;
      }
      const key = find(e);
      if (!key) return;
      e.preventDefault();
      if (!e.repeat) key.press();
    };
    const onKeyUp = (e: KeyboardEvent) => find(e)?.release(true);
    const releaseAll = () => keys.forEach((key) => key.release(false));

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', releaseAll);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', releaseAll);
    };
  }, [isActive]);

  const handleDown = (key: string, big: boolean) => {
    const enter = key === 'Enter';
    type.downSound(big, enter);
    setText((t) => (enter ? '' : (t + key).slice(-MAX_LENGTH)));
    hit(key === ' ' ? 'スペース' : key, enter ? type.enterMessage : hint);
  };

  return (
    <div className={s.keyboard}>
      <output className={s.screen} aria-live="off">
        <span>{text}</span>
      </output>
      <div className={s.keys}>
        {KEYS.map((key) => {
          const big = key === ' ' || key === 'Enter';
          const shape = key === ' ' ? s.space : key === 'Enter' ? s.enter : '';
          return (
            <PressButton
              key={key}
              className={`${s.key} ${shape}`}
              aria-label={key === ' ' ? 'スペース' : key}
              pressRef={(handle) => {
                if (handle) handles.current.set(key.toUpperCase(), handle);
                else handles.current.delete(key.toUpperCase());
              }}
              onDown={() => handleDown(key, big)}
              onUp={() => type.upSound(big)}
            >
              <span className={s.cap}>
                <b>{key === 'Enter' ? type.enterLabel : key.trim()}</b>
              </span>
            </PressButton>
          );
        })}
      </div>
    </div>
  );
}
