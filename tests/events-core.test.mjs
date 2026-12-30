import test from 'node:test';
import assert from 'node:assert/strict';
import Events from '../events-core.js';

const event = (overrides = {}) => ({
  id: 'event-demo',
  status: 'open',
  capacity: 8,
  registration_opens_at: '2026-12-01T00:00:00.000Z',
  registration_closes_at: '2026-12-31T23:59:59.000Z',
  starts_at: '2027-01-02T00:00:00.000Z',
  ...overrides
});

test('pending registrations are tracked separately and do not count as confirmed seats', () => {
  const result = Events.capacitySnapshot(event(), [
    { status: 'pending' }, { status: 'pending' }, { status: 'confirmed' }
  ]);
  assert.deepEqual(result, {
    capacity: 8, confirmed: 1, pending: 2, remaining: 7, full: false
  });
});

test('registration is available only while the event is open and inside its date window', () => {
  assert.equal(Events.canRegister(event(), Date.parse('2026-12-30T12:00:00Z')), true);
  assert.equal(Events.canRegister(event(), Date.parse('2026-11-30T23:59:59Z')), false);
  assert.equal(Events.canRegister(event(), Date.parse('2027-01-02T00:00:00Z')), false);
  assert.equal(Events.canRegister(event({ status: 'draft' }), Date.parse('2026-12-30T12:00:00Z')), false);
});

test('organizer cannot confirm a pending registration after confirmed capacity is full', () => {
  const registrations = Array.from({ length: 8 }, () => ({ status: 'confirmed' }));
  assert.equal(Events.canConfirmRegistration(event(), registrations, { status: 'pending' }), false);
});

test('only confirmed participants can view draw and schedule after publication', () => {
  const published = event({ status: 'draw_published' });
  assert.equal(Events.canViewDraw(published, { status: 'confirmed' }), true);
  assert.equal(Events.canViewSchedule(published, { status: 'confirmed' }), true);
  assert.equal(Events.canViewDraw(published, { status: 'pending' }), false);
  assert.equal(Events.canViewSchedule(event({ status: 'open' }), { status: 'confirmed' }), false);
});

test('registration transitions enforce actor permissions', () => {
  assert.equal(Events.transitionRegistration({ status: 'pending' }, 'confirmed', 'organizer').status, 'confirmed');
  assert.equal(Events.transitionRegistration({ status: 'pending' }, 'cancelled', 'player').status, 'cancelled');
  assert.throws(() => Events.transitionRegistration({ status: 'pending' }, 'confirmed', 'player'));
  assert.throws(() => Events.transitionRegistration({ status: 'rejected' }, 'confirmed', 'organizer'));
});
