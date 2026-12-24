import { useId, useState } from 'react';
import styles from './PowerOffMenu.module.css';

type Props = {
  onPowerOff: () => void;
  onCancel: () => void;
};

/** ここまで動かしたら、電源を切る */
const THRESHOLD = 96;

/** 「スライドで電源オフ」の画面。開くたびに作り直されるので、つまみは毎回左から始まる */
export function PowerOffMenu({ onPowerOff, onCancel }: Props) {
  const id = useId();
  const [value, setValue] = useState(0);
  const reset = () => setValue((v) => (v < THRESHOLD ? 0 : v));

  return (
    <div className={styles.menu}>
      <label className={styles.label} htmlFor={id}>
        スライドで電源オフ
      </label>
      <input
        id={id}
        className={styles.slider}
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => {
          const next = Number(e.target.value);
          setValue(next);
          if (next >= THRESHOLD) onPowerOff();
        }}
        onPointerUp={reset}
        onPointerCancel={reset}
      />
      <button type="button" className={styles.cancel} onClick={onCancel}>
        <span>キャンセル</span>
      </button>
    </div>
  );
}
