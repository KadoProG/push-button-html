let context: AudioContext | undefined;
let noise: AudioBuffer | undefined;
let enabled = true;

export function setSoundEnabled(value: boolean) {
  enabled = value;
}

export const isSoundEnabled = () => enabled;

/** 音を出せる状態なら AudioContext を返す。最初に鳴らすときに作る */
function getContext(): AudioContext | null {
  if (!enabled) return null;
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume().catch(() => {});
    return context;
  } catch {
    return null;
  }
}

/** 雑音のもと。0.2 秒ぶんを作っておき、使い回す */
function getNoise(ac: AudioContext) {
  if (!noise) {
    noise = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noise;
}

/** だんだん小さくなって消える音量 */
function fadeOut(ac: AudioContext, start: number, length: number, volume: number) {
  const gain = ac.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  gain.connect(ac.destination);
  return gain;
}

/** 高さが from から to（Hz）へ動く音。length と delay は秒 */
export function tone(
  from: number,
  to: number,
  length: number,
  volume: number,
  type: OscillatorType = 'sine',
  delay = 0,
) {
  const ac = getContext();
  if (!ac) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  osc.connect(fadeOut(ac, start, length, volume));
  osc.start(start);
  osc.stop(start + length);
}

/** 「カチッ」という短い雑音。frequency が高いほど軽い音になる */
export function click(frequency: number, length: number, volume: number) {
  const ac = getContext();
  if (!ac) return;
  const start = ac.currentTime;
  const source = ac.createBufferSource();
  source.buffer = getNoise(ac);
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.2;
  source.connect(filter).connect(fadeOut(ac, start, length, volume));
  source.start(start);
  source.stop(start + length);
}

/** 倍音を重ねたチャイム */
export function bell(frequency: number, delay = 0, length = 0.9) {
  tone(frequency, frequency, length, 0.22, 'sine', delay);
  tone(frequency * 2, frequency * 2, length * 0.5, 0.06, 'sine', delay);
}

/**
 * 「ザーッ」と続く、水や空気の流れる音。高さは from から to（Hz）へ動く。
 * 戻り値を呼ぶと、途中で止められる。
 */
export function rush(from: number, to: number, length: number, volume: number): () => void {
  const ac = getContext();
  if (!ac) return () => {};
  const start = ac.currentTime;
  const end = start + length;

  const source = ac.createBufferSource();
  source.buffer = getNoise(ac);
  source.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.8;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, end);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.15);
  gain.gain.setValueAtTime(volume, Math.max(start + 0.15, end - 0.6));
  gain.gain.exponentialRampToValueAtTime(0.001, end);

  source.connect(filter).connect(gain).connect(ac.destination);
  source.start(start);
  source.stop(end);

  return () => {
    const now = ac.currentTime;
    if (now >= end) return;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0.0001, now, 0.06);
    source.stop(now + 0.4);
  };
}
