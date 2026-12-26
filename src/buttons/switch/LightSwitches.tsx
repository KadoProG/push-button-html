import { useState, type CSSProperties } from 'react';
import { PressButton } from '../../components/PressButton';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { Lamps } from './Lamps';
import layout from './LightSwitches.module.css';
import { SWITCH_OPTIONS } from './options';
import { TYPES, type SwitchType } from './types';

function Switches({ type, hit }: PanelProps & { type: SwitchType }) {
  const [on, setOn] = useState(() => Array.from({ length: type.count }, () => false));
  const s = type.styles;

  /** i 番目を value にする。もうその状態なら、ひとことだけ返す */
  const set = (i: number, value: boolean, label: string) => {
    type.sound();
    if (on[i] === value) {
      hit(label, value ? 'もうついています' : 'もう消えています');
      return;
    }
    const next = on.map((v, j) => (j === i ? value : v));
    setOn(next);
    const lit = next.filter(Boolean).length;
    const message =
      type.count > 1 && lit === type.count
        ? '全部つきました。まぶしい'
        : lit === 0
          ? '真っ暗です'
          : value
            ? 'つきました'
            : '消しました';
    hit(label, message);
  };

  const dark = 1 - on.filter(Boolean).length / type.count;

  return (
    <div className={layout.room} style={{ '--dark': dark } as CSSProperties}>
      <Lamps kind={type.lamp} on={on} />
      <div className={s.plate}>
        {on.map((lit, i) =>
          type.action === 'toggle' ? (
            <PressButton
              key={i}
              className={s.switch}
              aria-label={`スイッチ${i + 1}（いまは${lit ? '入' : '切'}）`}
              lit={lit}
              onDown={() => set(i, !lit, `スイッチ${i + 1}（${lit ? '切' : '入'}）`)}
            >
              <span className={s.lever} />
            </PressButton>
          ) : (
            <div key={i} className={s.pair}>
              {/* 入っている間は「入」が、切れている間は「切」が沈んでいる */}
              <PressButton
                className={`${s.switch} ${s.onButton}`}
                aria-label="入"
                lit={lit}
                onDown={() => set(i, true, '入')}
              >
                <span className={s.lever} />
              </PressButton>
              <PressButton
                className={`${s.switch} ${s.offButton}`}
                aria-label="切"
                lit={!lit}
                onDown={() => set(i, false, '切')}
              >
                <span className={s.lever} />
              </PressButton>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function LightSwitches(props: PanelProps) {
  const { type } = readOptions(SWITCH_OPTIONS, props.options);
  // タイプを変えたら、全部消えた状態から作り直す
  return <Switches key={type} type={TYPES[type]} {...props} />;
}
