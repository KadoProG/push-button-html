export type ElevatorView = {
  floor: number;
  /** 動いている向き。止まっているときは null */
  moving: 'up' | 'down' | null;
  /** 行き先に選ばれている階 */
  calls: readonly number[];
};

type Config = {
  /** 行き先が無いときのひとこと */
  hint: string;
  /** 1階ぶん動くのにかかる時間（ミリ秒） */
  travelMs: number;
  /** 着いてからドアが開いている時間（ミリ秒） */
  doorMs: number;
  /** もう一度押して取り消せるか。古い機種は、押し込むと着くまで戻らない */
  canCancel: boolean;
};

type Listeners = {
  onChange: (view: ElevatorView) => void;
  onMessage: (message: string) => void;
  onArrive: () => void;
};

export const INITIAL_VIEW: ElevatorView = { floor: 1, moving: null, calls: [] };

const DOOR_HOLD_MS = 3000;
const DOOR_CLOSE_MS = 350;

/** エレベーターのかご。呼ばれた階を、進んでいる向きに近いほうから順に回る */
export class ElevatorCar {
  private calls = new Set<number>();
  private floor = INITIAL_VIEW.floor;
  private direction: 1 | -1 = 1;
  private state: 'idle' | 'moving' | 'door' = 'idle';
  private timer?: number;

  constructor(
    private config: Config,
    private on: Listeners,
  ) {}

  destroy() {
    clearTimeout(this.timer);
  }

  /** 行き先を選ぶ。選択済みなら取り消す */
  toggle(floor: number) {
    if (this.calls.has(floor)) {
      if (!this.config.canCancel) {
        this.on.onMessage('一度押すと、着くまで取り消せません');
        return;
      }
      this.calls.delete(floor);
      this.emit();
      this.on.onMessage(`${floor}階を取り消しました`);
      return;
    }
    this.calls.add(floor);
    this.emit();
    if (this.state === 'idle') this.next();
  }

  openDoor() {
    if (this.state === 'moving') return;
    this.on.onMessage('ドアを開けています');
    this.state = 'door';
    this.wait(DOOR_HOLD_MS, () => this.next());
  }

  closeDoor() {
    if (this.state !== 'door') return;
    this.on.onMessage('ドアが閉まります');
    this.wait(DOOR_CLOSE_MS, () => this.next());
  }

  private next() {
    clearTimeout(this.timer);
    if (this.calls.size === 0) {
      this.state = 'idle';
      this.emit();
      this.on.onMessage(this.config.hint);
      return;
    }
    if (this.calls.has(this.floor)) {
      this.arrive();
      return;
    }
    const hasCallAhead = [...this.calls].some((f) => (f - this.floor) * this.direction > 0);
    if (!hasCallAhead) this.direction = this.direction === 1 ? -1 : 1;
    this.state = 'moving';
    this.emit();
    this.on.onMessage(this.direction > 0 ? '上へまいります' : '下へまいります');
    this.wait(this.config.travelMs, () => {
      this.floor += this.direction;
      this.next();
    });
  }

  private arrive() {
    this.calls.delete(this.floor);
    this.state = 'door';
    this.emit();
    this.on.onArrive();
    this.on.onMessage(`${this.floor}階です。ドアが開きます`);
    this.wait(this.config.doorMs, () => this.next());
  }

  private wait(ms: number, fn: () => void) {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(fn, ms);
  }

  private emit() {
    const moving = this.state !== 'moving' ? null : this.direction > 0 ? 'up' : 'down';
    this.on.onChange({ floor: this.floor, moving, calls: [...this.calls] });
  }
}
