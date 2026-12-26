import { useEffect, useRef, useState } from 'react';
import { PressButton } from '../../components/PressButton';
import { bell, click, tone } from '../../lib/sound';
import type { PanelProps } from '../../panels';
import styles from './ElevatorButtons.module.css';
import { ElevatorCar, INITIAL_VIEW } from './ElevatorCar';

/** 実物と同じく、上の階ほど上に並べる */
const FLOORS = [5, 6, 3, 4, 1, 2];

export function ElevatorButtons({ hint, hit, say, isActive }: PanelProps) {
  const [view, setView] = useState(INITIAL_VIEW);
  const car = useRef<ElevatorCar>(null);

  useEffect(() => {
    const c = new ElevatorCar(hint, {
      onChange: setView,
      onMessage: say,
      onArrive: () => {
        if (!isActive()) return;
        bell(988);
        bell(784, 0.28, 1.2);
      },
    });
    car.current = c;
    return () => c.destroy();
  }, [hint, say, isActive]);

  const push = (label: string, action: (car: ElevatorCar) => void) => {
    click(1800, 0.03, 0.5);
    tone(1250, 1200, 0.07, 0.1);
    hit(label);
    if (car.current) action(car.current);
  };

  return (
    <div className={styles.panel}>
      <output className={styles.display} aria-live="off">
        <i>{view.arrow}</i>
        <b>{view.floor}</b>
      </output>
      <div className={styles.buttons}>
        {FLOORS.map((floor) => (
          <PressButton
            key={floor}
            className={styles.button}
            aria-label={`${floor}階`}
            lit={view.calls.includes(floor)}
            onDown={() => push(`${floor}階`, (c) => c.toggle(floor))}
          >
            <span>
              <b>{floor}</b>
            </span>
          </PressButton>
        ))}
        <PressButton
          className={styles.button}
          aria-label="ひらく"
          onDown={() => push('開', (c) => c.openDoor())}
        >
          <span>
            <b>開</b>
          </span>
        </PressButton>
        <PressButton
          className={styles.button}
          aria-label="とじる"
          onDown={() => push('閉', (c) => c.closeDoor())}
        >
          <span>
            <b>閉</b>
          </span>
        </PressButton>
      </div>
    </div>
  );
}
