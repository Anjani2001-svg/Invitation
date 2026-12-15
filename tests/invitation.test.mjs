import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { wedding } from '../config/wedding.ts';
import { sameDayStartIso, addMinutesIso, calendarUtcStamp, googleCalendarUrl, weddingIcs } from '../lib/calendar-core.ts';
import { getUsWeddingTime } from '../lib/us-time.ts';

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
test('all original page sections remain in the original order', () => {
  const source = readFileSync(new URL('../components/wedding-experience.tsx', import.meta.url), 'utf8');
  const anchors = ['id="home"', 'id="invitation"', 'id="details"', '<Countdown />', 'id="programme"', 'id="location"', 'id="rsvp"', '<footer'];
  let prior = -1;
  for (const anchor of anchors) { const at = source.indexOf(anchor); assert.ok(at > prior, anchor); prior = at; }
  assert.ok(source.includes('<RsvpForm />'));
  assert.ok(source.includes('<UsaTimeSelector'));
  assert.ok(source.includes('wedding.programme.map'));
  assert.ok(source.includes('<OurStoryGallery />'));
});
test('required original media and RSVP endpoint remain present', () => {
  for (const path of ['public/images/image1.jpg', 'public/images/image2.jpg', 'public/couple.jpg', 'public/videos/intro.mp4', 'public/music.mp3', 'app/api/rsvp/route.ts']) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
  }
});
