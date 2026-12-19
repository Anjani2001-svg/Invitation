import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createInvitationLink, readInvitationLink, isValidGuestName } from '../lib/invitation-link.ts';
import { validateRsvp } from '../lib/rsvp.ts';

const base = 'https://example.com/wedding/';

test('the main invitation displays the creator and starts with an empty name', () => {
  for (const search of ['', '?utm_source=message', '?other=value']) {
    assert.deepEqual(readInvitationLink(search), { isPersonalised: false, guestName: '' });
  }
});

test('personalised links round-trip full names, spaces, punctuation and Unicode', () => {
  for (const name of ['John Fernando', 'Anne-Marie O’Connor', 'Anjani & Vihan', 'Nimal + Family', 'José Silva', '日本語 名', '100% + & # ?', '  Guest Name  ', 'A'.repeat(100)]) {
    const link = new URL(createInvitationLink(`${base}?utm_source=message#rsvp`, name));
    assert.equal(link.origin + link.pathname, base);
    assert.equal(link.hash, '');
    assert.deepEqual([...link.searchParams.keys()], ['guest']);
    const invitation = readInvitationLink(link.search);
    assert.equal(invitation.isPersonalised, true);
    assert.equal(invitation.guestName, name.trim());
    assert.equal(validateRsvp({ name: invitation.guestName, attending: 'Yes', guests: 1 }).success, true);
  }
});

test('legacy links, invalid personalised names and empty guest parameters never expose the creator', () => {
  assert.deepEqual(readInvitationLink('?to=Anne+Perera'), { isPersonalised: true, guestName: 'Anne Perera' });
  for (const search of ['?guest=', '?to=', '?guest=A', '?guest=' + 'A'.repeat(101)]) {
    assert.deepEqual(readInvitationLink(search), { isPersonalised: true, guestName: '' });
  }
  assert.deepEqual(readInvitationLink('?guest=Jane+Doe&to=Other+Name'), { isPersonalised: true, guestName: 'Jane Doe' });
});

test('the generator rejects empty and out-of-range names', () => {
  for (const name of ['', '   ', 'A', 'A'.repeat(101)]) {
    assert.equal(isValidGuestName(name), false);
    assert.throws(() => createInvitationLink(base, name));
  }
  assert.equal(isValidGuestName(' A B '), true);
});

test('the page passes the URL name to the editable RSVP form and conditionally mounts the creator', () => {
  const experience = readFileSync(new URL('../components/wedding-experience.tsx', import.meta.url), 'utf8');
  const form = readFileSync(new URL('../components/rsvp-form.tsx', import.meta.url), 'utf8');
  const creator = readFileSync(new URL('../components/invitation-link-creator.tsx', import.meta.url), 'utf8');
  assert.match(experience, /invitation && !invitation\.isPersonalised \? <InvitationLinkCreator \/> : null/);
  assert.match(experience, /<RsvpForm key=\{guest\} initialName=\{guest\} \/>/);
  assert.match(experience, /Dear \{guest\}/);
  assert.match(form, /useState\(initialName\)/);
  assert.match(form, /setName\(initialName\)/);
  assert.match(form, /value=\{name\}/);
  assert.match(form, /setName\(e\.target\.value\)/);
  assert.match(creator, /createInvitationLink\(window\.location\.href, name\)/);
  assert.match(creator, /navigator\.clipboard\.writeText\(link\)/);
  assert.match(creator, /resultRef\.current\?\.select\(\)/);
});
