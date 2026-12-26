import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { readOptions } from '../../lib/options';
import type { PanelProps } from '../../panels';
import layout from './ElevatorButtons.module.css';
import { ElevatorCar, INITIAL_VIEW } from './ElevatorCar';
import { ELEVATOR_OPTIONS } from './options';
import { SKINS, type Skin } from './skins';

/** 実物と同じく、上の階ほど上に並べる */
const BUTTON_ORDER = [5, 6, 3, 4, 1, 2];
const FLOORS = [1, 2, 3, 4, 5, 6];

function DoorIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 40 24" aria-hidden="true">
      <path d={open ? 'M15 4 5 12l10 8zM25 4l10 8-10 8z' : 'M5 4l10 8-10 8zM35 4 25 12l10 8z'} />
      <path d="M20 2v20" />
    </svg>
  );
}

function Elevator({ skin, hint, hit, say, isActive }: PanelProps & { skin: Skin }) {
  const [view, setView] = useState(INITIAL_VIEW);
  const car = useRef<ElevatorCar>(null);
  const s = skin.styles;

  useEffect(() => {
    const c = new ElevatorCar(
      { hint, travelMs: skin.travelMs, doorMs: skin.doorMs, canCancel: skin.canCancel },
      {
        onChange: setView,
        onMessage: say,
        onArrive: () => isActive() && skin.arriveSound(),
      },
    );
    car.current = c;
    return () => c.destroy();
  }, [skin, hint, say, isActive]);

  const push = (label: string, action: (car: ElevatorCar) => void) => {
    skin.pressSound();
    hit(label);
    if (car.current) action(car.current);
  };

  const door = (open: boolean) => (
    <PressButton
      className={`${layout.button} ${s.button} ${open ? s.open : s.close}`}
      aria-label={open ? 'ひらく' : 'とじる'}
      onDown={() => push(open ? '開' : '閉', (c) => (open ? c.openDoor() : c.closeDoor()))}
    >
      <span className={s.cap}>{skin.doorIcons ? <DoorIcon open={open} /> : <b>{open ? '開' : '閉'}</b>}</span>
    </PressButton>
  );

  return (
    <div className={`${layout.plate} ${s.plate}`}>
      <skin.Indicator view={view} floors={FLOORS} />
      <div className={layout.service}>
        <span className={s.speaker} />
        <PressButton
          className={s.alarm}
          aria-label="非常呼び出し"
          onDown={() => {
            skin.alarmSound();
            hit('非常', '非常ボタンです。いたずらに押してはいけません');
          }}
        >
          <span>非常</span>
        </PressButton>
      </div>
      <div className={layout.buttons}>
        {BUTTON_ORDER.map((floor) => (
          <PressButton
            key={floor}
            className={`${layout.button} ${s.button}`}
            aria-label={`${floor}階`}
            lit={view.calls.includes(floor)}
            onDown={() => push(`${floor}階`, (c) => c.toggle(floor))}
          >
            <span className={s.cap}>
              <b>{floor}</b>
            </span>
          </PressButton>
        ))}
        {door(true)}
        {door(false)}
      </div>
    </div>
  );
}

export function ElevatorButtons(props: PanelProps) {
  const { type } = readOptions(ELEVATOR_OPTIONS, props.options);
  // タイプを変えたら、かごを1階に戻して作り直す
  return <Elevator key={type} skin={SKINS[type]} {...props} />;
}
