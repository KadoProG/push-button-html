import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { vibrate } from '../lib/vibrate';

/** 軽く叩いても沈みが見えるよう、最低でもこの時間は沈めておく */
const MIN_PRESSED_MS = 90;

export type PressCallbacks = {
  onDown?: () => void;
  /** completed は、指を離して押し終えたら true、途中で取り消されたら false */
  onUp?: (completed: boolean) => void;
};

export type PressHandle = {
  press: () => void;
  release: (completed: boolean) => void;
};

const isPressKey = (e: KeyboardEvent) => e.key === ' ' || e.key === 'Enter';

/** マウス・指・キーボード・読み上げソフトからの操作を、「押す」「放す」の2つにまとめる */
export function usePress({ onDown, onUp }: PressCallbacks) {
  const [pressed, setPressed] = useState(false);
  const held = useRef(false);
  const pressedAt = useRef(0);
  const timer = useRef<number>(undefined);

  const callbacks = useRef<PressCallbacks>({ onDown, onUp });
  useLayoutEffect(() => {
    callbacks.current = { onDown, onUp };
  });
  useEffect(() => () => clearTimeout(timer.current), []);

  const press = useCallback(() => {
    if (held.current) return;
    held.current = true;
    pressedAt.current = performance.now();
    clearTimeout(timer.current);
    setPressed(true);
    vibrate();
    callbacks.current.onDown?.();
  }, []);

  const release = useCallback((completed: boolean) => {
    if (!held.current) return;
    held.current = false;
    const rest = MIN_PRESSED_MS - (performance.now() - pressedAt.current);
    timer.current = window.setTimeout(() => setPressed(false), Math.max(0, rest));
    callbacks.current.onUp?.(completed);
  }, []);

  const handlers = useMemo(
    () => ({
      onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
        if (e.button) return;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // 捕まえられなくても、押すこと自体はできる
        }
        press();
      },
      onPointerUp: () => release(true),
      onPointerCancel: () => release(false),
      onBlur: () => release(false),
      onContextMenu: (e: MouseEvent) => e.preventDefault(),
      onKeyDown: (e: KeyboardEvent) => {
        if (!isPressKey(e)) return;
        e.preventDefault();
        e.stopPropagation();
        if (!e.repeat) press();
      },
      onKeyUp: (e: KeyboardEvent) => {
        if (!isPressKey(e)) return;
        e.preventDefault();
        e.stopPropagation();
        release(true);
      },
      // 読み上げソフトなどは、押す・放すを伴わずに click だけを送ってくる
      onClick: (e: MouseEvent) => {
        if (e.detail !== 0 || held.current) return;
        press();
        window.setTimeout(() => release(true), MIN_PRESSED_MS);
      },
    }),
    [press, release],
  );

  return { pressed, press, release, handlers };
}
