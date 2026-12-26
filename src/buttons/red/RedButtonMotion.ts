import { prefersReducedMotion } from '../../lib/motion';
import { tone } from '../../lib/sound';
import { Confetti } from './Confetti';
import { SPRINGS, type Spring } from './looks';

/** 押した深さ。0 が元の位置、1 が底 */
const DEPTH = { hover: -0.05, pressed: 0.8, charged: 0.92 };

/** 押し始めてから、ためが始まるまでと、満タンになるまでの時間（ミリ秒） */
const CHARGE_DELAY = 220;
const CHARGE_TIME = 1300;

type Elements = {
  unit: HTMLElement;
  plunger: HTMLElement;
  ring: SVGElement;
  canvas: HTMLCanvasElement;
};

/** idle: 押していない / pressed: 押している / charging: たまっている途中 / full: 満タン */
export type RedButtonPhase = 'idle' | 'pressed' | 'charging' | 'full';

export type MotionConfig = {
  /** 押すとき・戻るときのばね。null なら一瞬で動かす */
  springs: { down: Spring; up: Spring } | null;
  /** 長押しでためるか */
  charge: boolean;
};

/** 赤いボタンの沈み、ためのリング、紙吹雪。毎フレーム動くので、React の state を通さず直接描く */
export class RedButtonMotion {
  private confetti: Confetti;
  private position = 0;
  private velocity = 0;
  private charge = 0;
  private isDown = false;
  private isHovered = false;
  private isFull = false;
  private pressedAt = -1000;
  private frame = 0;
  private previous = 0;
  private phase: RedButtonPhase = 'idle';
  private config: MotionConfig = { springs: SPRINGS.smooth, charge: true };

  constructor(
    private el: Elements,
    private onPhase: (phase: RedButtonPhase) => void,
  ) {
    this.confetti = new Confetti(el.canvas);
    addEventListener('resize', this.onResize);
  }

  destroy() {
    removeEventListener('resize', this.onResize);
    cancelAnimationFrame(this.frame);
  }

  configure(config: MotionConfig) {
    this.config = config;
    this.wake();
  }

  press() {
    this.isDown = true;
    this.isFull = false;
    this.pressedAt = performance.now();
    this.setPhase('pressed');
    this.wake();
  }

  /** 放す。それまでにたまった量（0〜1）を返す */
  release() {
    const { charge } = this;
    this.isDown = false;
    this.charge = 0;
    this.setPhase('idle');
    this.wake();
    return charge;
  }

  hover(value: boolean) {
    this.isHovered = value;
    this.wake();
  }

  celebrate() {
    if (prefersReducedMotion()) return;
    this.confetti.burst(this.el.unit.getBoundingClientRect());
    this.wake();
  }

  private onResize = () => this.confetti.resize();

  private setPhase(phase: RedButtonPhase) {
    if (phase === this.phase) return;
    this.phase = phase;
    this.onPhase(phase);
  }

  /** 止まっているときは requestAnimationFrame を回さない */
  private wake() {
    if (this.frame) return;
    this.previous = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const dt = Math.min((now - this.previous) / 1000, 0.032);
    this.previous = now;

    if (this.isDown && this.config.charge) this.updateCharge(now);
    // 軽く叩いただけでも沈みが見えるよう、80ms は押したままにする
    const held = this.isDown || now < this.pressedAt + 80;
    const target = this.updatePosition(dt, held);
    this.confetti.step(dt);
    this.draw();

    const moving = Math.abs(this.velocity) > 0.01 || Math.abs(this.position - target) > 0.002;
    this.frame =
      held || moving || this.confetti.active ? requestAnimationFrame(this.tick) : 0;
  };

  private updateCharge(now: number) {
    const elapsed = now - this.pressedAt - CHARGE_DELAY;
    this.charge = Math.min(1, Math.max(0, elapsed / CHARGE_TIME));
    if (this.charge > 0.02) this.setPhase(this.charge < 1 ? 'charging' : 'full');
    if (this.charge >= 1 && !this.isFull) {
      this.isFull = true;
      tone(880, 1320, 0.18, 0.15, 'triangle');
    }
  }

  private updatePosition(dt: number, held: boolean) {
    const target = held
      ? DEPTH.pressed + this.charge * (DEPTH.charged - DEPTH.pressed)
      : this.isHovered
        ? DEPTH.hover
        : 0;

    const { springs } = this.config;
    if (!springs || prefersReducedMotion()) {
      this.position = held ? target : 0;
      this.velocity = 0;
      return this.position;
    }
    const { stiffness, damping } = held ? springs.down : springs.up;
    const steps = 4;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      this.velocity += ((target - this.position) * stiffness - this.velocity * damping) * h;
      this.position += this.velocity * h;
    }
    return target;
  }

  private draw() {
    const { plunger, ring } = this.el;
    plunger.style.transform = `translateY(calc(var(--d) * ${this.position.toFixed(4)}))`;
    ring.setAttribute('stroke-dasharray', `${this.charge * 100} 200`);
    ring.style.opacity = this.charge > 0 ? '1' : '0';
  }
}
