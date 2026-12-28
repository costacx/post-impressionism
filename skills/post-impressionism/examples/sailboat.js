// sailboat.js: second example. Thick strokes paint a sun, a sea and a boat. Copy it over assets/scene.js to see it.
import { run, ramp, ease, pop } from './stage.js';
import { current, around, line, place, word, flower, patches, oval, lin, P } from './brush.js';
const { sin, hypot } = Math, INK = '#1b2350', SUN = [200, 420];

// 1. the currents: the sky turns around the sun and two clouds, the sea comes and goes
const SKY = current((x) => 0.3 * sin(x * 0.012), [[...SUN, 180, 5], [540, 360, 130, -4], [420, 620, 110, 3]]), wet = (t) => (x, y) => 0.45 * sin(x * 0.022 + y * 0.03 + t * 2.4);
// 2. a boat, drawn around (0, 0)
const boat = (t) => [
  { draw: (q) => { q.fillStyle = lin(q, -10, 0, 180, 0, '#fffdf0', '#ffe0b0', '#e8a07a'); q.fill(P(`M8 -330Q${190 + 14 * sin(t * 3)} -190 176 -70H8Z`)); }, flow: (x, y) => 1.2 + x * 0.003, size: 13, len: 60, vary: 0.08, lines: () => line('M8 -330Q190 -190 176 -70H8Z', INK, 7) },
  { draw: (q) => { q.fillStyle = '#e8482c'; q.fill(P('M-10 -290Q-120 -170 -130 -70H-10Z')); }, flow: (x) => 1.9 + x * 0.003, size: 12, len: 50, lines: () => line('M-10 -290Q-120 -170 -130 -70H-10Z', INK, 7) },
  { draw: (q) => { q.fillStyle = lin(q, 0, -50, 0, 50, '#ffd84a', '#f08a2c', '#8a3a4a'); q.fill(P('M-190 -50H210Q170 50 90 56H-90Q-160 50 -190 -50Z')); }, flow: (x) => -x * 0.0015, size: 14, len: 70, lines: () => [...line('M-190 -50H210Q170 50 90 56H-90Q-160 50 -190 -50', INK, 8), ...line('M0 -345V-50', '#7a3a2a', 12)] },
];
// 3. every pose: the regions, from back to front. when: the second in which each point gets painted
const scene = (t) => [
  { draw: (q) => { q.fillStyle = lin(q, 0, 0, 0, 800, '#2f6fc0', '#5ab8d0', '#c8e8b0', '#ffd88a'); q.fillRect(0, 0, 720, 820); patches([[540, 360, 130, 80, '#f0a8c0'], [420, 620, 110, 60, '#fff0d0'], [...SUN, 170, 170, '#ffe890'], [...SUN, 120, 120, '#ffc83a'], [...SUN, 70, 70, '#ffa02c'], [...SUN, 34, 34, '#fff6c8']])(q); }, flow: SKY, size: 15, len: 84, vary: 0.12, drift: 45, when: (x, y) => 0.1 + hypot(x - SUN[0], y - SUN[1]) / 900 },
  { draw: (q) => { q.fillStyle = lin(q, 0, 780, 0, 1280, '#3fa8a8', '#2a78b8', '#23408a'); q.fillRect(0, 780, 720, 500); patches([[210, 860, 90, 16, '#ffd84a'], [180, 930, 70, 14, '#ffb03a'], [230, 1000, 60, 12, '#ffd84a']])(q); }, flow: wet(t), size: 16, len: 76, vary: 0.17, when: (x, y) => 0.7 + (y - 780) / 700 + x / 2400 },
  t > 1.4 && place(boat(t), 400 + 700 * (1 - ease(ramp(t, 1.4, 1.1))), 900 + 8 * sin(t * 2.4), { r: 0.05 * sin(t * 2.4 + 1) }),
  { draw: (q) => { q.fillStyle = '#23508a'; q.fillRect(0, 960, 720, 330); }, flow: wet(t + 0.6), size: 17, len: 80, vary: 0.2, when: (x, y) => 0.9 + (y - 780) / 700 + x / 2400 },
  word('SAIL AWAY', 360, 180, 100, '#fff6dc', { when: (x) => 1.5 + x / 1000 }),
  { lines: () => [70, 190, 520, 640].flatMap((x, i) => flower(x, 1180 + 30 * (i % 2), 34, ['#ff7a9a', '#ffc22c'][i % 2], { turn: i + 0.2 * sin(t * 2), k: pop(t, 2.2 + i * 0.12) })) },
];
run({ scene, dur: 4, sounds: [[0.1, 'whoosh'], [0.8, 'wave'], [1.4, 'whoosh'], [2.3, 'pop'], [2.8, 'bell']] });
