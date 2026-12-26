import { useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions } from '../../lib/options';
import { tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import layout from './CrossingButton.module.css';
import { CROSSING_OPTIONS } from './options';
import { BAR_COUNT, TrafficLight, type Light } from './TrafficLight';
import { TYPES, type CrossingType, type Phase } from './types';

const LIGHTS: Record<Phase, Light> = { idle: 'stop', waiting: 'stop', go: 'go', blink: 'blink' };

const WAIT_MS = 3000;
const GO_MS = 4600;
const BLINK_MS = 2500;

function Crossing({ type, hint, hit, say, isActive }: PanelProps & { type: CrossingType }) {
  const [phase, setPhase, getPhase] = useLiveState<Phase>('idle');
  const [bars, setBars] = useState(BAR_COUNT);
  const after = useTimers();
  const s = type.styles;

  /** ms かけて、目盛りを1つずつ減らす */
  const countDown = (ms: number) => {
    setBars(BAR_COUNT);
    for (let i = 1; i <= BAR_COUNT; i++) after((ms * i) / BAR_COUNT, () => setBars(BAR_COUNT - i));
  };

  const startCycle = () => {
    setPhase('waiting');
    countDown(WAIT_MS);
    after(WAIT_MS, () => {
      setPhase('go');
      say('青になりました');
      countDown(GO_MS + BLINK_MS);
      for (let i = 0; i < 4; i++) after(i * 1100, () => isActive() && type.walkSound());
    });
    after(WAIT_MS + GO_MS, () => {
      setPhase('blink');
      say('点滅したら、無理に渡らない');
    });
    after(WAIT_MS + GO_MS + BLINK_MS, () => {
      setPhase('idle');
      setBars(BAR_COUNT);
      say(hint);
    });
  };

  const push = () => {
    type.pressSound();
    switch (getPhase()) {
      case 'idle':
        tone(1760, 1760, 0.08, 0.15, 'square', 0.08);
        hit('押ボタン', 'もうすぐ青になります');
        startCycle();
        break;
      case 'waiting':
        hit('押ボタン', '連打しても早くなりません');
        break;
      default:
        hit('押ボタン', 'いま渡れます');
    }
  };

  return (
    <div className={layout.crossing}>
      <TrafficLight light={LIGHTS[phase]} kind={type.signal} bars={phase === 'idle' ? 0 : bars} />
      <div className={s.box} data-phase={phase}>
        <b className={s.title}>{type.title}</b>
        <output className={s.display}>
          <b>{type.display[phase]}</b>
        </output>
        <PressButton className={s.button} aria-label="押ボタン" onDown={push}>
          <span className={s.cap}>{type.capText && <b>{type.capText}</b>}</span>
        </PressButton>
      </div>
    </div>
  );
}

export function CrossingButton(props: PanelProps) {
  const { type } = readOptions(CROSSING_OPTIONS, props.options);
  // タイプを変えたら、赤信号から作り直す
  return <Crossing key={type} type={TYPES[type]} {...props} />;
}
