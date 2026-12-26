import { PressButton } from '../../components/PressButton';
import type { ToiletControls } from './controls';
import styles from './SensorPlate.module.css';

/** 手をかざすと流れる、黒いガラスの操作盤。下に、手で押すボタンもある */
export function SensorPlate({ onFlush }: ToiletControls) {
  return (
    <div className={styles.plate}>
      <b className={styles.note}>手をかざすと流れます</b>
      <PressButton
        className={styles.eye}
        aria-label="センサーに手をかざす"
        onDown={() => onFlush('big', 'センサー')}
      />
      <PressButton
        className={styles.manual}
        aria-label="流す"
        onDown={() => onFlush('small', '流す')}
      >
        <b>流す</b>
      </PressButton>
    </div>
  );
}
