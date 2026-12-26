import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import type { PressHandle } from '../../hooks/usePress';
import { click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './KeyboardButtons.module.css';

const KEYS = [...'QWERTASDFG', ' ', 'Enter'];
const MAX_LENGTH = 18;

const shapeOf = (key: string) =>
  key === ' ' ? styles.space : key === 'Enter' ? styles.enter : '';

/** 同じ音が続かないよう、小さいキーは打つたびに少しだけ高さを変える */
const downSound = (big: boolean) => {
  click(big ? 1100 : 2300 + Math.random() * 500, 0.045, 0.9);
  tone(big ? 130 : 210, 70, 0.05, 0.3);
};

export function KeyboardButtons({ hint, hit, isActive }: PanelProps) {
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
    downSound(big);
    setText((t) => (key === 'Enter' ? '' : (t + key).slice(-MAX_LENGTH)));
    hit(key === ' ' ? 'スペース' : key, key === 'Enter' ? 'ッターン！' : hint);
  };

  return (
    <div className={styles.keyboard}>
      <output className={styles.screen} aria-live="off">
        <span>{text}</span>
      </output>
      <div className={styles.keys}>
        {KEYS.map((key) => {
          const big = key === ' ' || key === 'Enter';
          return (
            <PressButton
              key={key}
              className={`${styles.key} ${shapeOf(key)}`}
              aria-label={key === ' ' ? 'スペース' : key}
              pressRef={(handle) => {
                if (handle) handles.current.set(key.toUpperCase(), handle);
                else handles.current.delete(key.toUpperCase());
              }}
              onDown={() => handleDown(key, big)}
              onUp={() => click(big ? 1900 : 3600, 0.025, 0.35)}
            >
              <span>
                <b>{key.trim()}</b>
              </span>
            </PressButton>
          );
        })}
      </div>
    </div>
  );
}
