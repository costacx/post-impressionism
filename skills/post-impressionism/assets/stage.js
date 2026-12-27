// stage.js: the easel, the stop-motion clock and the capture hook.
import { studio } from './brush.js';
// The picture is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };

/** scene(t) returns the regions of one pose, from back to front. poses: pictures per second */
export async function run({ scene, dur = 8, poses = 12, sounds = [] }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number); await document.fonts.load("40px 'Archivo Black'"); const paint = studio(w, h);
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; }, draw = () => { if (drawn === pose) return; drawn = pose; paint(scene(pose / poses), pose / poses); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
