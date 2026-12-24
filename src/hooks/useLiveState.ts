import { useCallback, useRef, useState } from 'react';

/** useState に、タイマーの中からでも最新の値を読める get を足したもの */
export function useLiveState<T>(initial: T) {
  const [value, setValue] = useState(initial);
  const latest = useRef(initial);

  const set = useCallback((next: T) => {
    latest.current = next;
    setValue(next);
  }, []);
  const get = useCallback(() => latest.current, []);

  return [value, set, get] as const;
}
