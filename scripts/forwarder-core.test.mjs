// Regression tests for the shared forwarder core (_shared/analytics/js/next-forwarder-core.js): the SDK 0.5
// first_in_session AddToCart filter and the order contact source (contactOnOrder), the latter also through
// the Triple Whale adapter. The core runs in a vm sandbox with a stub document; events go through
// window.NextDataLayerTransformFn as the SDK pushes them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const SRC = readFileSync(new URL('../_shared/analytics/js/next-forwarder-core.js', import.meta.url), 'utf8');
const TW_SRC = readFileSync(new URL('../_shared/analytics/js/triplewhale.adapter.js', import.meta.url), 'utf8');

function load(win = {}) {
  const listeners = {};
  const document = {
    readyState: 'complete',
    addEventListener: (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); },
    querySelector: () => null,
    querySelectorAll: () => [],
  };
  const window = Object.assign({
    location: { search: '', hostname: 'shop.example.com' },
    console: { log() {}, warn() {} },
  }, win);
  const context = vm.createContext({ window, document, console: window.console, setTimeout, clearTimeout });
  vm.runInContext(SRC, context);
  const sent = [];
  const adapter = (extra = {}) => ({
    name: 'test', isActive: () => true, allowedEvents: null,
    map: { dl_add_to_cart: 'add_to_cart', dl_purchase: 'purchase' },
    send: (name, ec, evt) => sent.push([name, evt.event_id]),
    ...extra,
  });
  const push = (evt) => window.NextDataLayerTransformFn(evt);
  const run = (src) => vm.runInContext(src, context);
  return { window, document, listeners, sent, adapter, push, run, fwd: window.NextForwarder };
}

test('SDK 0.5 dl_add_to_cart: only the first add in the session is forwarded', () => {
  const r = load();
  r.fwd.register(r.adapter());
  r.push({ event: 'dl_add_to_cart', event_id: 'a1', first_in_session: true, ecommerce: {} });
  r.push({ event: 'dl_add_to_cart', event_id: 'a2', first_in_session: false, ecommerce: {} });
  r.push({ event: 'dl_purchase', event_id: 'p1', ecommerce: {} });
  assert.deepEqual(r.sent, [['add_to_cart', 'a1'], ['purchase', 'p1']]);
});

test('SDK 0.4 dl_add_to_cart (no first_in_session) is forwarded as before', () => {
  const r = load();
  r.fwd.register(r.adapter());
  r.push({ event: 'dl_add_to_cart', event_id: 'a1', ecommerce: {} });
  r.push({ event: 'dl_add_to_cart', event_id: 'a2', ecommerce: {} });
  assert.deepEqual(r.sent.map((s) => s[1]), ['a1', 'a2']);
});

test('allAddToCart: true forwards every SDK 0.5 add', () => {
  const r = load();
  r.fwd.register(r.adapter({ allAddToCart: true }));
  r.push({ event: 'dl_add_to_cart', event_id: 'a1', first_in_session: true, ecommerce: {} });
  r.push({ event: 'dl_add_to_cart', event_id: 'a2', first_in_session: false, ecommerce: {} });
  assert.deepEqual(r.sent.map((s) => s[1]), ['a1', 'a2']);
});

test('the filter also applies to the replayed backlog of a late adapter', () => {
  const r = load({ NextDataLayer: [
    { event: 'dl_add_to_cart', event_id: 'a1', first_in_session: true, ecommerce: {} },
    { event: 'dl_add_to_cart', event_id: 'a2', first_in_session: false, ecommerce: {} },
  ] });
  r.fwd.register(r.adapter());
  assert.deepEqual(r.sent.map((s) => s[1]), ['a1']);
});

test('getStatus() reports allAddToCart per adapter', () => {
  const r = load();
  r.fwd.register(r.adapter({ name: 'plain' }));
  r.fwd.register(r.adapter({ name: 'all', allAddToCart: true }));
  assert.deepEqual(JSON.parse(JSON.stringify(r.fwd.getStatus().map(({ name, allAddToCart }) => ({ name, allAddToCart })))), [
    { name: 'plain', allAddToCart: false },
    { name: 'all', allAddToCart: true },
  ]);
});

test('a dl_add_to_cart flag encoded other than true counts as a repeat add', () => {
  const r = load();
  r.fwd.register(r.adapter());
  ['false', 0, null].forEach((v, i) => r.push({ event: 'dl_add_to_cart', event_id: 'x' + i, first_in_session: v, ecommerce: {} }));
  assert.deepEqual(r.sent, []);
});

// ---- order contact source (contactOnOrder) ----------------------------------------------------------

const ORDER = {
  event: 'dl_purchase', event_id: '101614',
  user_properties: { visitor_type: 'logged_in', customer_email: ' Jane.Doe@Example.com ', customer_phone: '+16505550194' },
  ecommerce: { transaction_id: '101614', value: 50, currency: 'USD', items: [{ item_id: '12', quantity: 1 }] },
};

function contactAdapter(r, extra = {}) {
  const contacts = [];
  r.fwd.register(r.adapter({
    contactRequiresMarketingConsent: false, contactOnOrder: true,
    onContact: (c) => contacts.push(JSON.parse(JSON.stringify(c))),
    ...extra,
  }));
  return contacts;
}

test('contactOnOrder: dl_purchase sends one contact from the order, email as the order holds it', () => {
  const r = load();
  const contacts = contactAdapter(r);
  r.push(ORDER);
  assert.deepEqual(contacts, [{ email: 'Jane.Doe@Example.com', phone: '+16505550194', source: 'order' }]);
  assert.deepEqual(r.sent, [['purchase', '101614']], 'the purchase is still forwarded');
});

test('contactOnOrder: sent when dl_purchase is blocked or not allowed for the adapter, and no purchase goes out', () => {
  const blocked = load();
  const c1 = contactAdapter(blocked, { blockedEvents: ['dl_purchase', 'dl_upsell_purchase'] });
  blocked.push(ORDER);
  assert.equal(c1.length, 1);
  assert.deepEqual(blocked.sent, []);

  const notAllowed = load();
  const c2 = contactAdapter(notAllowed, { allowedEvents: ['dl_add_to_cart'] });
  notAllowed.push(ORDER);
  assert.equal(c2.length, 1);
  assert.deepEqual(notAllowed.sent, []);
});

test('contactOnOrder: not from the pre-redirect copy, once from the replay, once for a repeated push', () => {
  const r = load();
  const contacts = contactAdapter(r);
  r.push({ ...ORDER, _willRedirect: true });
  assert.equal(contacts.length, 0, 'the checkout page copy sends nothing');
  r.push(ORDER);
  r.push(ORDER);
  assert.equal(contacts.length, 1);
});

test('contactOnOrder: a late adapter gets it from the queued backlog', () => {
  const r = load({ NextDataLayer: [ORDER] });
  const contacts = contactAdapter(r);
  assert.equal(contacts.length, 1);
  assert.equal(contacts[0].source, 'order');
});

test('contactOnOrder: only dl_purchase, only with the flag, only for adapters not gated on accepts_marketing', () => {
  const upsell = load();
  const c1 = contactAdapter(upsell);
  upsell.push({ ...ORDER, event: 'dl_upsell_purchase', event_id: '101614-US1' });
  upsell.push({ ...ORDER, event: 'dl_user_data', event_id: 'u1' });
  assert.equal(c1.length, 0);

  const off = load();
  const c2 = contactAdapter(off, { contactOnOrder: false });
  off.push(ORDER);
  assert.equal(c2.length, 0);

  const gated = load();
  const c3 = contactAdapter(gated, { contactRequiresMarketingConsent: undefined });
  gated.push(ORDER);
  assert.equal(c3.length, 0, 'the page after the order has no accepts_marketing box to read');
});

test('contactOnOrder: phone only as E.164, a malformed email is left out, nothing usable sends nothing', () => {
  const props = (user_properties) => ({ ...ORDER, user_properties });
  const national = load();
  const c1 = contactAdapter(national);
  national.push(props({ customer_email: 'a@b.co', customer_phone: '(650) 555-0194' }));
  assert.deepEqual(c1, [{ email: 'a@b.co', source: 'order' }]);

  const phoneOnly = load();
  const c2 = contactAdapter(phoneOnly);
  phoneOnly.push(props({ customer_email: 'not-an-email', customer_phone: '+16505550194' }));
  assert.deepEqual(c2, [{ phone: '+16505550194', source: 'order' }]);

  const none = load();
  const c3 = contactAdapter(none);
  none.push(props({ visitor_type: 'guest' }));
  none.push({ ...ORDER, user_properties: undefined });
  assert.equal(c3.length, 0);
  assert.equal(none.sent.length, 1, 'the purchase itself is unaffected');
});

test('getStatus() reports the order contact source', () => {
  const r = load();
  contactAdapter(r, { name: 'order' });
  contactAdapter(r, { name: 'gated', contactRequiresMarketingConsent: true });
  r.fwd.register(r.adapter({ name: 'plain' }));
  const status = JSON.parse(JSON.stringify(r.fwd.getStatus()));
  assert.equal(status[0].contact.onOrder, true);
  assert.equal(status[1].contact.onOrder, false);
  assert.equal(status[2].contact, null);
});

// The Triple Whale adapter on top of the core: what TriplePixel receives for an express wallet order
// (nothing typed into the checkout form) on a Shop Sync store, where the purchase is blocked.
function loadTripleWhale(win = {}) {
  const calls = [];
  const r = load({
    __triplewhaleName: 'shop.example.com',
    __triplewhaleContact: 'true',
    __triplewhaleBlockedEvents: 'dl_purchase, dl_upsell_purchase',
    TriplePixel: (...a) => calls.push(JSON.parse(JSON.stringify(a))),
    ...win,
  });
  r.run(TW_SRC);
  return { ...r, calls };
}

test('Triple Whale: an order sends one Contact with its email and phone, and no Purchase when blocked', () => {
  const r = loadTripleWhale();
  r.push(ORDER);
  assert.deepEqual(r.calls, [['Contact', { email: 'Jane.Doe@Example.com', phone: '+16505550194' }]]);
});

test('Triple Whale: the order Contact goes out before the Purchase when the purchase is not blocked', () => {
  const r = loadTripleWhale({ __triplewhaleBlockedEvents: '' });
  r.push(ORDER);
  assert.deepEqual(r.calls.map((c) => c[0]), ['Contact', 'Purchase']);
});

test('Triple Whale: no order Contact while triplewhale_contact_enabled is off', () => {
  const r = loadTripleWhale({ __triplewhaleContact: '' });
  r.push(ORDER);
  assert.deepEqual(r.calls, []);
});

// SDK 0.5 checkout fields are named data-next-field="…" (0.4: data-next-checkout-field / os-checkout-field).
// A minimal element whose matches() understands the [attr="value"] and input[type="tel"] selectors the core uses.
function field(attrs, value) {
  return {
    value,
    type: attrs.type || 'text',
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    matches(selectors) {
      return selectors.split(',').map((x) => x.trim()).some((sel) => {
        const m = sel.match(/^(input)?\[([\w-]+)="([^"]*)"\]$/);
        return !!m && attrs[m[2]] === m[3];
      });
    },
  };
}

for (const [label, attrs] of [
  ['SDK 0.5 data-next-field', { 'data-next-field': 'email', type: 'email' }],
  ['SDK 0.4 data-next-checkout-field', { 'data-next-checkout-field': 'email', type: 'email' }],
]) {
  test(`field entry: a valid email typed into a ${label} input sends one contact`, async () => {
    const r = load({ __triplewhaleName: 'shop.example.com', __triplewhaleContact: 'true', TriplePixel: () => {} });
    const contacts = [];
    r.fwd.register({
      name: 'id', isActive: () => true, allowedEvents: null, map: {}, send() {},
      contactRequiresMarketingConsent: false, contactOnFieldEntry: true,
      onContact: (c) => contacts.push([c.email, c.source]),
    });
    const el = field(attrs, ' jane@example.com ');
    for (const fn of r.listeners.blur || []) fn({ type: 'blur', target: el });
    await new Promise((res) => setTimeout(res, 450));
    assert.deepEqual(contacts, [['jane@example.com', 'field:blur']]);
  });
}
