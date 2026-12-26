import { useCallback, useEffect, useState } from 'react';
import { resolveOptions, type OptionDef } from '../lib/options';
import { load, save } from '../lib/storage';

/** ボタンごとの設定。localStorage に保存し、次に開いたときも同じ見た目にする */
export function useOptions(panelId: string, defs: readonly OptionDef[]) {
  const key = `options:${panelId}`;
  const [options, setOptions] = useState(() => resolveOptions(defs, load(key)));

  useEffect(() => {
    if (defs.length > 0) save(key, options);
  }, [key, defs, options]);

  const setOption = useCallback((id: string, choice: string) => {
    setOptions((prev) => ({ ...prev, [id]: choice }));
  }, []);

  return [options, setOption] as const;
}
