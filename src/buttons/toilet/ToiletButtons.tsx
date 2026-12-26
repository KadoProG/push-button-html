import { useEffect, useRef, type ComponentType } from 'react';
import { useLiveState } from '../../hooks/useLiveState';
import { useTimers } from '../../hooks/useTimers';
import { readOptions, type OptionValues } from '../../lib/options';
import { click, rush, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import { PRESSURE_LEVELS, type FlushSize, type Spray, type ToiletControls } from './controls';
import { FlushValve } from './FlushValve';
import { TOILET_OPTIONS } from './options';
import { SensorPlate } from './SensorPlate';
import styles from './ToiletButtons.module.css';
import { ToiletView } from './ToiletView';
import { WashletRemote } from './WashletRemote';

type TypeId = OptionValues<typeof TOILET_OPTIONS>['type'];

const TYPES: Record<
  TypeId,
  { Controls: ComponentType<ToiletControls>; pressSound: () => void }
> = {
  washlet: { Controls: WashletRemote, pressSound: () => tone(2000, 2000, 0.06, 0.1) },
  valve: {
    Controls: FlushValve,
    pressSound: () => {
      click(600, 0.06, 0.9);
      tone(150, 60, 0.1, 0.5);
    },
  },
  sensor: { Controls: SensorPlate, pressSound: () => tone(1800, 1800, 0.08, 0.08) },
};

/** 流れている時間（ミリ秒） */
const FLUSH_MS: Record<FlushSize, number> = { big: 3600, small: 2200 };
const SPRAY_NAMES: Record<Spray, string> = { oshiri: 'おしり', bidet: 'ビデ' };
/** 流水音が自動で止まるまでの時間（秒） */
const MASKING_SECONDS = 25;

export function ToiletButtons({ options, hint, hit, say, isActive }: PanelProps) {
  const { type } = readOptions(TOILET_OPTIONS, options);
  const { Controls, pressSound } = TYPES[type];
  const [flushing, setFlushing, isFlushing] = useLiveState(false);
  const [spray, setSpray, getSpray] = useLiveState<Spray | null>(null);
  const [pressure, setPressure, getPressure] = useLiveState(3);
  const [masking, setMasking, isMasking] = useLiveState(false);
  const after = useTimers();
  /** 鳴りつづける音を止める関数 */
  const stopSpraySound = useRef(() => {});
  const stopMaskingSound = useRef(() => {});
  const cancelMaskingEnd = useRef(() => {});

  useEffect(
    () => () => {
      stopSpraySound.current();
      stopMaskingSound.current();
    },
    [],
  );

  const startSpraySound = () => {
    stopSpraySound.current();
    const pitch = 1800 + getPressure() * 500;
    stopSpraySound.current = rush(pitch, pitch, 60, 0.05 + getPressure() * 0.03);
  };

  const stopSpray = () => {
    stopSpraySound.current();
    setSpray(null);
  };

  const controls: ToiletControls = {
    spray,
    pressure,
    masking,
    onFlush: (size, label) => {
      pressSound();
      if (isFlushing()) {
        hit(label, 'いま流しています');
        return;
      }
      stopSpray();
      setFlushing(true);
      rush(1400, 320, FLUSH_MS[size] / 1000, size === 'big' ? 0.55 : 0.35);
      hit(label, size === 'big' ? 'ジャーーーッ（大）' : 'ジャーッ（小）');
      after(FLUSH_MS[size], () => {
        setFlushing(false);
        if (isActive()) tone(90, 50, 0.5, 0.2);
        say('流し終わりました。すっきり');
      });
    },
    onSpray: (kind) => {
      pressSound();
      if (getSpray() === kind) {
        hit(SPRAY_NAMES[kind], '止めるときは「止」を押してください');
        return;
      }
      setSpray(kind);
      startSpraySound();
      hit(SPRAY_NAMES[kind], `${SPRAY_NAMES[kind]}洗浄を始めました。止めるときは「止」`);
    },
    onStop: () => {
      tone(1500, 1500, 0.12, 0.1);
      const wasOn = getSpray() !== null;
      stopSpray();
      hit('止', wasOn ? '止めました' : hint);
    },
    onPressure: (delta) => {
      pressSound();
      const next = Math.max(1, Math.min(PRESSURE_LEVELS, getPressure() + delta));
      setPressure(next);
      if (getSpray()) startSpraySound();
      hit(delta > 0 ? '水勢＋' : '水勢−', `水勢 ${next}`);
    },
    onMasking: () => {
      pressSound();
      cancelMaskingEnd.current();
      stopMaskingSound.current();
      if (isMasking()) {
        setMasking(false);
        hit('流水音', '流水音を止めました');
        return;
      }
      setMasking(true);
      stopMaskingSound.current = rush(1100, 1100, MASKING_SECONDS, 0.3);
      cancelMaskingEnd.current = after(MASKING_SECONDS * 1000, () => setMasking(false));
      hit('流水音', '流水音を流しています。もう一度押すと止まります');
    },
  };

  return (
    <div className={styles.toilet} data-type={type}>
      <ToiletView className={styles.view} flushing={flushing} spray={spray} />
      <div className={styles.controls}>
        <Controls {...controls} />
      </div>
    </div>
  );
}
