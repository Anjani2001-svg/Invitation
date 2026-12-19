import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('lace uses the supplied local image, separate gutters, mirrored right edge and mobile spacing', () => {
  const css = read('app/globals.css');
  const asset = readFileSync(new URL('../public/images/sage-lace-border.webp', import.meta.url));
  assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
  assert.match(css, /padding-inline: var\(--lace-width\)/);
  assert.match(css, /background-image: url\('\/images\/sage-lace-border\.webp'\)/);
  assert.match(css, /background-repeat: repeat-y/);
  assert.match(css, /::after \{ right: 0; transform: scaleX\(-1\); \}/);
  assert.match(css, /--lace-width: 13px/);
});

test('petals appear only after opening, finish within five seconds and respect reduced motion', () => {
  const experience = read('components/wedding-experience.tsx');
  const petals = read('components/invitation-petals.tsx');
  const css = read('app/globals.css');
  assert.match(experience, /phase === "open" \? <InvitationPetals \/> : null/);
  const timings = [...petals.matchAll(/delay: ([\d.]+), duration: ([\d.]+)/g)];
  assert.equal(timings.length, 8);
  assert.ok(timings.every(([,delay,duration]) => Number(delay) + Number(duration) < 5));
  assert.match(petals, /className="invitation-petals" aria-hidden="true"/);
  assert.match(css, /\.invitation-petals \{[^}]*pointer-events: none;/);
  assert.match(css, /animation: invitation-petal-drift var\(--petal-duration\) linear var\(--petal-delay\) 1 both/);
  assert.match(css, /\.invitation-petal:nth-child\(n\+5\) \{ display: none; \}/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.invitation-petals \{ display: none; \}/);
});
