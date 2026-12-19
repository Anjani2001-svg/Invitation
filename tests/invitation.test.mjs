import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { wedding } from '../config/wedding.ts';
import { sameDayStartIso, addMinutesIso, calendarUtcStamp, googleCalendarUrl, weddingIcs } from '../lib/calendar-core.ts';
import { getUsWeddingTime } from '../lib/us-time.ts';
import { validateRsvp } from '../lib/rsvp.ts';

const mass = { id: 'ceremony', title: 'Nuptial Mass', startIso: wedding.date.iso, endIso: addMinutesIso(wedding.date.iso, 120), location: `${wedding.ceremony.venue}, ${wedding.ceremony.address}`, description: wedding.ceremony.note, timezone: 'Asia/Colombo' };
const receptionStart = sameDayStartIso(wedding.date.iso, wedding.reception.time);
const reception = { id: 'reception', title: 'Wedding Reception', startIso: receptionStart, endIso: addMinutesIso(receptionStart, 240), location: `${wedding.reception.venue}, ${wedding.reception.address}`, description: wedding.reception.note, timezone: 'Asia/Colombo' };

test('source wedding times are preserved and calendar conversion is exact', () => {
  assert.equal(calendarUtcStamp(mass.startIso), '20270522T103000Z');
  assert.equal(calendarUtcStamp(reception.startIso), '20270522T133000Z');
  assert.equal(calendarUtcStamp(reception.endIso), '20270522T173000Z');
  assert.equal(getUsWeddingTime(mass.startIso, 'America/New_York').time, '6:30 AM EDT');
  assert.equal(getUsWeddingTime(reception.startIso, 'America/Los_Angeles').time, '6:30 AM PDT');
});
test('combined calendar has two distinct timed events with reminders', () => {
  const ics = weddingIcs([mass, reception]);
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.equal((ics.match(/BEGIN:VALARM/g) || []).length, 2);
  assert.match(ics, /DTSTART:20270522T103000Z/);
  assert.match(ics, /DTSTART:20270522T133000Z/);
  assert.match(ics, /UID:wedding-ceremony-20270522/);
  assert.match(ics, /UID:wedding-reception-20270522/);
  for (const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75);
});
test('Google Calendar preserves both individual times and location', () => {
  for (const event of [mass, reception]) {
    const url = new URL(googleCalendarUrl(event));
    assert.equal(url.searchParams.get('dates'), `${calendarUtcStamp(event.startIso)}/${calendarUtcStamp(event.endIso)}`);
    assert.equal(url.searchParams.get('location'), event.location);
  }
});
test('compact invitation preserves five ordered sections behind envelope', () => {
  const source = readFileSync(new URL('../components/wedding-experience.tsx', import.meta.url), 'utf8');
  const anchors = ['id="home"', '<OurStoryGallery active=', 'id="invitation"', '<Countdown />', 'id="programme"', 'id="location"', 'id="rsvp"', '<footer'];
  let prior = -1;
  for (const anchor of anchors) { const at = source.indexOf(anchor); assert.ok(at > prior, anchor); prior = at; }
  for (const obsolete of ['<video', 'envelope-button', 'Tap to open', '<iframe', 'wedding.programme.map']) assert.ok(!source.includes(obsolete), obsolete);
  assert.match(source, /<RsvpForm key=\{guest\} initialName=\{guest\} \/>/);
  assert.match(source, /<EnvelopeOpening /);
  assert.match(source, /inert=\{phase !== "open"\}/);
  assert.match(source, /<UsaTimeSelector/);
  assert.match(source, /<ProgrammeCarousel \/>/);
  assert.equal((source.match(/<EventCard /g)||[]).length, 2);
});
test('original portrait, supplied envelope and RSVP endpoint remain; old music and video removed', () => {
  for (const path of ['public/images/image1.jpg', 'public/images/image2.jpg', 'public/couple.jpg', 'public/envelope-olive.webp', 'app/api/rsvp/route.ts']) assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  for (const path of ['public/music.mp3', 'public/videos/intro.mp4', 'public/church-entrance.mp4', 'public/church-entrance-poster.jpg']) assert.ok(!existsSync(new URL(`../${path}`, import.meta.url)), path);
  assert.doesNotMatch(readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8'), /church-entrance/);
});
test('compact RSVP preserves the optional phone field in the API contract', () => {
  const base = { name: 'Test Guest', phone: '', attending: 'Yes', guests: 2, message: 'Blessings', website: '' };
  const accepted = validateRsvp(base);
  assert.equal(accepted.success, true);
  assert.deepEqual(accepted.data, { name: 'Test Guest', phone: '', attending: 'Yes', guests: 2, message: 'Blessings' });
  const declined = validateRsvp({...base, attending: 'No'});
  assert.equal(declined.success, true);
  assert.equal(declined.data.guests, 0);
  assert.equal(validateRsvp({...base, guests: 6}).success, false);
});


test('editorial photo and text-free envelope remain accessible', () => {
  const envelope = readFileSync(new URL('../components/envelope-opening.tsx', import.meta.url), 'utf8');
  const gallery = readFileSync(new URL('../components/our-story-gallery.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
  assert.match(envelope, /aria-label="Open wedding invitation"/);
  assert.match(envelope, /src="\/envelope-olive.webp"/);
  assert.doesNotMatch(envelope, /Tap to open|<video/);
  assert.match(envelope, /className="envelope-hinged-flap"/);
  assert.match(css, /@keyframes envelope-flap-unfold/);
  assert.match(css, /transform-origin: 50% 0%/);
  assert.match(css, /rotateX\(175deg\)/);
  assert.doesNotMatch(envelope, /envelope-card|coupleNames/);
  assert.doesNotMatch(css, /envelope-card-rise|\.envelope-card/);
  assert.doesNotMatch(css, /@keyframes editorial-envelope-open/);
  assert.match(gallery, /<figcaption/);
  assert.match(gallery, /object-contain/);
  assert.doesNotMatch(gallery, /BotanicalSprig|av-photo-expand/);
  assert.match(css, /aspect-ratio: 1242\/1629; border-radius: 0/);
  assert.match(css, /\.refined-portrait-frame \{[^}]*border: 3px solid #656b48/);
});
test('bundled background music is available on opening; external player removed', () => {
  const music = readFileSync(new URL('../config/music.ts', import.meta.url), 'utf8');
  const control = readFileSync(new URL('../components/background-music.tsx', import.meta.url), 'utf8');
  const experience = readFileSync(new URL('../components/wedding-experience.tsx', import.meta.url), 'utf8');
  assert.match(music, /The Vow \(Wedding Version\)/);
  assert.match(music, /NEXT_PUBLIC_WEDDING_MUSIC_URL/);
  assert.match(music, /audioUrl: authorisedRecording \|\| "\/audio\/wedding-instrumental.mp3"/);
  assert.ok(readFileSync(new URL('../public/audio/wedding-instrumental.mp3', import.meta.url)).length > 100000);
  assert.match(control, /src=\{weddingMusic.audioUrl\}/);
  assert.match(control, /audio.play\(\)/);
  assert.match(control, /preload="auto" loop/);
  assert.doesNotMatch(control, /iframe|embedUrl|playerOpen/);
  assert.ok(experience.indexOf('musicRef.current?.start()') < experience.indexOf('setPhase("opening")'));
});
