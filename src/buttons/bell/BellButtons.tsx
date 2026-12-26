import { useRef, useState } from 'react';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { BELL_OPTIONS } from './options';
import { TYPES, type BellType } from './types';

function Bell({ type, hit, say }: PanelProps & { type: BellType }) {
  const [ringing, setRinging, isRinging] = useLiveState(false);
  const [count, setCount] = useState(0);
  const after = useTimers();
  const cancel = useRef<() => void>(undefined);

  const press = () => {
    if (isRinging() && type.lockedMessage) {
      hit(type.label, type.lockedMessage);
      return;
    }
    cancel.current?.();
    setRinging(true);
    setCount((n) => n + 1);
    type.sound();
    hit(type.label, type.message);
    cancel.current = after(type.ringMs, () => {
      setRinging(false);
      say(type.afterMessage);
    });
  };

  return <type.Component ringing={ringing} count={count} onPress={press} />;
}

export function BellButtons(props: PanelProps) {
  const { type } = readOptions(BELL_OPTIONS, props.options);
  // タイプを変えたら、鳴っていない状態から作り直す
  return <Bell key={type} type={TYPES[type]} {...props} />;
}
