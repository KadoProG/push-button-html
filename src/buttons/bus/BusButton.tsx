import { Fragment } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import { BUS_OPTIONS } from './options';
import { TYPES } from './types';

const NEXT_STOP_MS = 7000;

export function BusButton({ options, hit, say }: PanelProps) {
  const type = TYPES[readOptions(BUS_OPTIONS, options).type];
  const s = type.styles;
  const [lit, setLit, isLit] = useLiveState(false);
  const after = useTimers();

  const push = () => {
    type.pressSound();
    if (isLit()) {
      hit('降車ボタン', 'もう光っています。大丈夫、止まります');
      return;
    }
    setLit(true);
    type.stopSound();
    hit('降車ボタン', '次、とまります');
    after(NEXT_STOP_MS, () => {
      setLit(false);
      say('停留所に着きました。次も押せます');
    });
  };

  const note = (
    <b>
      {type.note.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </b>
  );

  return (
    <div className={s.pole}>
      <div className={s.box} data-lit={lit || undefined}>
        <output className={s.lamp}>
          <b>{type.lampText}</b>
        </output>
        {!type.noteOnButton && <p className={s.note}>{note}</p>}
        <PressButton className={s.button} aria-label="降車ボタン" onDown={push}>
          <span className={s.cap}>{type.noteOnButton && note}</span>
        </PressButton>
      </div>
    </div>
  );
}
