import { useImperativeHandle, type ButtonHTMLAttributes, type Ref } from 'react';
import { usePress, type PressCallbacks, type PressHandle } from '../hooks/usePress';
import styles from './PressButton.module.css';

type Props = PressCallbacks &
  Pick<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'aria-label' | 'children' | 'className' | 'style' | 'onPointerEnter' | 'onPointerLeave'
  > & {
    /** 点灯しているか。data-lit になる */
    lit?: boolean;
    /** 外から押す・放すための口。手元のキーと連動させるときに使う */
    pressRef?: Ref<PressHandle>;
  };

/** 押し込めるボタンの土台。沈んでいる間は data-pressed が付くので、見た目は CSS で変える */
export function PressButton({ onDown, onUp, lit, pressRef, className = '', ...rest }: Props) {
  const { pressed, press, release, handlers } = usePress({ onDown, onUp });
  useImperativeHandle(pressRef, () => ({ press, release }), [press, release]);

  return (
    <button
      type="button"
      className={`${styles.button} ${className}`}
      data-pressed={pressed || undefined}
      data-lit={lit || undefined}
      {...rest}
      {...handlers}
    />
  );
}
