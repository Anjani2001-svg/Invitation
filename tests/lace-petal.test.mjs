import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('supplied olive lace frames the actual document without floating over content', () => {
  const css = read('app/globals.css');
  const asset = readFileSync(new URL('../public/images/olive-lace-trim.webp', import.meta.url));
  assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
  assert.match(css, /padding-block: var\(--lace-height\)/);
  assert.match(css, /background-image: url\('\/images\/olive-lace-trim\.webp'\)/);
  assert.match(css, /background-repeat: repeat-x/);
  assert.match(css, /\[data-opened="true"\]::after \{ bottom: 0; transform: scaleY\(-1\); \}/);
  assert.match(css, /\[data-opened="true"\]::after \{[^}]*position: absolute;/);
  assert.doesNotMatch(css, /\[data-opened="true"\]::after \{[^}]*position: fixed;/);
  assert.match(css, /\[data-opened="true"\] \.refined-header \{[^}]*position: relative;[^}]*top: auto;[^}]*background: #f5f1eb;/);
  assert.match(css, /\.invitation-content::after \{[^}]*inset-block: var\(--lace-height\);/);
  assert.match(css, /--lace-height: 16px/);

});

test('original mirrored sage side embroidery is retained alongside horizontal trim', () => {
  const css = read('app/globals.css');
  const asset = readFileSync(new URL('../public/images/sage-lace-border.webp', import.meta.url));
  assert.equal(asset.toString('ascii', 8, 12), 'WEBP');
  assert.match(css, /padding-inline: var\(--lace-width\)/);
  assert.match(css, /background-image: url\('\/images\/sage-lace-border\.webp'\)/);
  assert.match(css, /background-repeat: repeat-y/);
  assert.match(css, /\.invitation-content::after \{ right: 0; transform: scaleX\(-1\); \}/);
  assert.match(css, /\.invitation-content::after \{[^}]*pointer-events: none;/);
  assert.match(css, /--lace-width: 13px/);
});

test('petals drift continuously after opening, can be paused and respect reduced motion', () => {
  const experience = read('components/wedding-experience.tsx');
  const petals = read('components/invitation-petals.tsx');
  const css = read('app/globals.css');
  assert.match(experience, /phase === "open" \? <InvitationPetals paused=\{petalsPaused\} \/> : null/);
  const timings = [...petals.matchAll(/delay: (-[\d.]+), duration: ([\d.]+)/g)];
  assert.equal(timings.length, 8);
  assert.ok(timings.every(([,delay,duration]) => Number(delay) < 0 && Number(duration) >= 15));
  assert.match(petals, /className="invitation-petals" data-paused=\{paused\} aria-hidden="true"/);
  assert.match(css, /\.invitation-petals \{[^}]*pointer-events: none;/);
  assert.match(css, /animation: invitation-petal-drift var\(--petal-duration\) linear var\(--petal-delay\) infinite both/);
  assert.match(css, /\.invitation-petal:nth-child\(n\+5\) \{ display: none; \}/);
  assert.match(css, /animation-play-state: paused/);
  assert.match(experience, /Resume petals.*Pause petals/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.invitation-petals \{ display: none; \}/);
});
