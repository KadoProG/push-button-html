import { PressButton } from '../../components/PressButton';
import { PRESSURE_LEVELS, type ToiletControls } from './controls';
import styles from './WashletRemote.module.css';

function SprayIcon() {
  return (
    <svg viewBox="0 0 40 28" aria-hidden="true">
      <path d="M20 26V12M20 12q-1-8-9-9M20 12q1-8 9-9M20 14Q14 8 6 12M20 14q6-6 14-2" />
    </svg>
  );
}

/** 壁に付いた温水洗浄便座のリモコン */
export function WashletRemote({
  spray,
  pressure,
  masking,
  onFlush,
  onSpray,
  onStop,
  onPressure,
  onMasking,
}: ToiletControls) {
  return (
    <div className={styles.remote}>
      <div className={styles.main}>
        <PressButton className={`${styles.key} ${styles.stop}`} aria-label="止" onDown={onStop}>
          <b>止</b>
        </PressButton>
        <PressButton
          className={`${styles.key} ${styles.oshiri}`}
          aria-label="おしり"
          lit={spray === 'oshiri'}
          onDown={() => onSpray('oshiri')}
        >
          <SprayIcon />
          <b>おしり</b>
        </PressButton>
        <PressButton
          className={`${styles.key} ${styles.bidet}`}
          aria-label="ビデ"
          lit={spray === 'bidet'}
          onDown={() => onSpray('bidet')}
        >
          <SprayIcon />
          <b>ビデ</b>
        </PressButton>
        <div className={styles.flush}>
          <span>流す</span>
          <PressButton
            className={`${styles.key} ${styles.silver}`}
            aria-label="流す（大）"
            onDown={() => onFlush('big', '流す（大）')}
          >
            <b>大</b>
          </PressButton>
          <PressButton
            className={`${styles.key} ${styles.silver}`}
            aria-label="流す（小）"
            onDown={() => onFlush('small', '流す（小）')}
          >
            <b>小</b>
          </PressButton>
        </div>
      </div>
      <div className={styles.sub}>
        <span>水勢</span>
        <PressButton
          className={`${styles.key} ${styles.small}`}
          aria-label="水勢を弱く"
          onDown={() => onPressure(-1)}
        >
          <b>−</b>
        </PressButton>
        <span className={styles.leds}>
          {Array.from({ length: PRESSURE_LEVELS }, (_, i) => (
            <i key={i} data-on={i < pressure || undefined} />
          ))}
        </span>
        <PressButton
          className={`${styles.key} ${styles.small}`}
          aria-label="水勢を強く"
          onDown={() => onPressure(1)}
        >
          <b>＋</b>
        </PressButton>
        <PressButton
          className={`${styles.key} ${styles.small} ${styles.masking}`}
          aria-label="流水音"
          lit={masking}
          onDown={onMasking}
        >
          <b>♪ 音</b>
        </PressButton>
      </div>
    </div>
  );
}
