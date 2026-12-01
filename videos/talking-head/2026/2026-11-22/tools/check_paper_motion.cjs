// Numerical QA of the actual motion module. No browser, media or renderer.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const project = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(project, 'src/scenes/paperMotion.ts'), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const exportsObject = {};
new Function('exports', compiled)(exportsObject);
const { smoothMotion, paperClock } = exportsObject;
const input = [0, 30, 80, 120, 160, 181];
const output = [0, 54, 97, 130, 180, 228];
const clock = f => paperClock(f, input, output);
const epsilon = 0.0001;
const speed = (fn, t) => (fn(t + epsilon) - fn(t - epsilon)) / (2 * epsilon);
for (let i = 0; i <= 1000; i++) {
  const x = i / 1000;
  const value = smoothMotion(x, 0, 1);
  assert.ok(value >= 0 && value <= 1);
  if (i > 0) assert.ok(value >= smoothMotion(x - .001, 0, 1));
}
assert.ok(Math.abs(speed(t => smoothMotion(t, 0, 1), 0)) < .000001);
assert.ok(Math.abs(speed(t => smoothMotion(t, 0, 1), 1)) < .000001);
for (let i = 0; i < input.length; i++) assert.equal(clock(input[i]), output[i]);
let previous = clock(0);
let maxFrameAdvance = 0;
let holds = 0;
for (let frame = .05; frame <= 181; frame += .05) {
  const value = clock(frame);
  assert.ok(Number.isFinite(value) && value >= previous - 1e-9 && value <= 228);
  previous = value;
}
for (let f = 1; f <= 181; f++) {
  const delta = clock(f) - clock(f - 1);
  maxFrameAdvance = Math.max(maxFrameAdvance, delta);
  if (delta === 0) holds++;
}
const joins = input.slice(1, -1).map(anchor => {
  const before = (clock(anchor) - clock(anchor - epsilon)) / epsilon;
  const after = (clock(anchor + epsilon) - clock(anchor)) / epsilon;
  assert.ok(Math.abs(before - after) < .0001);
  return { anchor, before, after, speedJump: Math.abs(before - after) };
});
const report = { status: 'pass', method: 'Executed actual TypeScript motion module; monotonicity, endpoint velocity, clock anchor accuracy and one-sided speed continuity', samples: 3620, continuousClock: true, roundedFrameHolds: holds, maxFrameAdvance, joins, renderStarted: false, pending: ['visual playback', 'composition pixels'] };
fs.writeFileSync(path.join(project, 'qa/motion-v7.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ status: report.status, largestAnchorSpeedJump: Math.max(...joins.map(j => j.speedJump)), maxFrameAdvance, renderStarted: false }));
