type SynthVoice = {
  ctx: AudioContext;
  nodes: AudioNode[];
  timer: number | null;
};

const PROGRESSIONS: Record<string, number[][]> = {
  violet: [
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66],
    [164.81, 196.0, 246.94],
  ],
  lanterns: [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [246.94, 311.13, 369.99],
    [196.0, 246.94, 293.66],
  ],
  afterimage: [
    [146.83, 220.0, 293.66],
    [130.81, 196.0, 261.63],
    [174.61, 220.0, 349.23],
    [164.81, 246.94, 329.63],
  ],
  tide: [
    [196.0, 246.94, 293.66],
    [174.61, 220.0, 261.63],
    [164.81, 196.0, 246.94],
    [146.83, 185.0, 220.0],
  ],
};

let voice: SynthVoice | null = null;
let audioEl: HTMLAudioElement | null = null;

function stopVoice() {
  if (voice) {
    if (voice.timer) window.clearInterval(voice.timer);
    voice.nodes.forEach((node) => {
      try {
        (node as OscillatorNode).stop?.();
      } catch {
        /* already stopped */
      }
      node.disconnect();
    });
    voice.ctx.close().catch(() => undefined);
    voice = null;
  }
  if (audioEl) {
    audioEl.pause();
    audioEl.src = "";
    audioEl = null;
  }
}

function playChord(ctx: AudioContext, freqs: number[], destination: AudioNode) {
  const now = ctx.currentTime;
  freqs.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = index === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07 / (index + 1), now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(now);
    osc.stop(now + 3.5);
  });
}

export function stopPlayback() {
  stopVoice();
}

export async function startPlayback(options: {
  src?: string;
  synthKey: string;
  onEnded?: () => void;
}) {
  stopVoice();
  if (options.src) {
    audioEl = new Audio(options.src);
    audioEl.addEventListener("ended", () => options.onEnded?.());
    await audioEl.play();
    return { kind: "file" as const, element: audioEl };
  }

  const ctx = new AudioContext();
  const master = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;
  master.gain.value = 0.9;
  filter.connect(master);
  master.connect(ctx.destination);

  const chords = PROGRESSIONS[options.synthKey] || PROGRESSIONS.violet;
  let step = 0;
  playChord(ctx, chords[0], filter);
  const timer = window.setInterval(() => {
    step = (step + 1) % chords.length;
    playChord(ctx, chords[step], filter);
  }, 3400);

  voice = { ctx, nodes: [master, filter], timer };
  return { kind: "synth" as const, ctx };
}

export function setVolume(value: number) {
  if (audioEl) audioEl.volume = value;
  if (voice) {
    const master = voice.nodes[0] as GainNode;
    master.gain.value = value;
  }
}

export function getAudioElement() {
  return audioEl;
}
