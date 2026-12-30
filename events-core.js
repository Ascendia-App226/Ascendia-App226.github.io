/* Ascendia Events Core
 * Règles métier pures pour les événements gratuits / mode de démonstration.
 * Aucun paiement, aucune donnée de compte et aucun appel réseau ici.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.AscendiaEventsCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var EVENT_STATES = ['draft', 'open', 'registration_closed', 'draw_published', 'live', 'finished', 'cancelled'];
  var REGISTRATION_STATES = ['pending', 'confirmed', 'rejected', 'cancelled'];

  function validEvent(event) {
    return !!event && EVENT_STATES.indexOf(event.status) !== -1 &&
      Number.isInteger(Number(event.capacity)) && Number(event.capacity) > 0;
  }

  function countByStatus(registrations) {
    var counts = { pending: 0, confirmed: 0, rejected: 0, cancelled: 0 };
    (Array.isArray(registrations) ? registrations : []).forEach(function (r) {
      if (r && Object.prototype.hasOwnProperty.call(counts, r.status)) counts[r.status] += 1;
    });
    return counts;
  }

  function capacitySnapshot(event, registrations) {
    if (!validEvent(event)) throw new TypeError('Événement ou capacité invalide.');
    var counts = countByStatus(registrations);
    var capacity = Number(event.capacity);
    return {
      capacity: capacity,
      confirmed: counts.confirmed,
      pending: counts.pending,
      remaining: Math.max(0, capacity - counts.confirmed),
      full: counts.confirmed >= capacity
    };
  }

  function canRegister(event, now) {
    if (!validEvent(event) || event.status !== 'open') return false;
    var time = Number(now == null ? Date.now() : now);
    var opens = event.registration_opens_at ? Date.parse(event.registration_opens_at) : -Infinity;
    var closes = event.registration_closes_at ? Date.parse(event.registration_closes_at) : Infinity;
    var starts = event.starts_at ? Date.parse(event.starts_at) : Infinity;
    if (![opens, closes, starts].every(function (n) { return Number.isFinite(n) || n === Infinity || n === -Infinity; })) return false;
    return time >= opens && time <= closes && time < starts;
  }

  function canConfirmRegistration(event, registrations, registration) {
    if (!validEvent(event) || !registration || registration.status !== 'pending') return false;
    if (event.status !== 'open' && event.status !== 'registration_closed') return false;
    var snapshot = capacitySnapshot(event, registrations);
    return snapshot.confirmed < snapshot.capacity;
  }

  function canViewDraw(event, registration) {
    return !!event && ['draw_published', 'live', 'finished'].indexOf(event.status) !== -1 &&
      !!registration && registration.status === 'confirmed';
  }

  function canViewSchedule(event, registration) {
    return canViewDraw(event, registration);
  }

  function transitionRegistration(registration, nextStatus, actor) {
    if (!registration || REGISTRATION_STATES.indexOf(registration.status) === -1 ||
        REGISTRATION_STATES.indexOf(nextStatus) === -1) {
      throw new TypeError('Inscription ou statut invalide.');
    }
    var organizer = actor === 'organizer';
    var player = actor === 'player';
    var current = registration.status;
    var allowed = (organizer && current === 'pending' && (nextStatus === 'confirmed' || nextStatus === 'rejected')) ||
      (organizer && current === 'confirmed' && nextStatus === 'cancelled') ||
      (player && current === 'pending' && nextStatus === 'cancelled');
    if (!allowed) throw new Error('Transition d’inscription non autorisée.');
    return Object.assign({}, registration, { status: nextStatus });
  }

  return Object.freeze({
    EVENT_STATES: Object.freeze(EVENT_STATES.slice()),
    REGISTRATION_STATES: Object.freeze(REGISTRATION_STATES.slice()),
    capacitySnapshot: capacitySnapshot,
    canRegister: canRegister,
    canConfirmRegistration: canConfirmRegistration,
    canViewDraw: canViewDraw,
    canViewSchedule: canViewSchedule,
    transitionRegistration: transitionRegistration
  });
});
