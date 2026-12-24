import { useEffect, useState } from 'react';
import styles from './LockScreen.module.css';

type Props = {
  volume: number;
  showVolume: boolean;
};

const DAYS = '日月火水木金土';

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** 時計の出ている待ち受け画面 */
export function LockScreen({ volume, showVolume }: Props) {
  const now = useNow();
  return (
    <div className={styles.lock}>
      <small className={styles.date}>
        {`${now.getMonth() + 1}月${now.getDate()}日 ${DAYS[now.getDay()]}曜日`}
      </small>
      <b className={styles.clock}>
        {`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`}
      </b>
      <span className={styles.volume} data-show={showVolume || undefined}>
        <i style={{ height: `${volume}%` }} />
      </span>
    </div>
  );
}
