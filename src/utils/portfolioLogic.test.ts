import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatDeckCounter,
  nextCardIndex,
  prevCardIndex,
  shouldDismissCard,
  toggleWorkSelection,
  validateContactForm,
  wrapIndex,
} from './portfolioLogic';
import {
  CREDENTIAL_CARDS,
  RECEIPT_ITEMS,
  SERVICE_ITEMS,
  WORK_ITEMS,
} from '../data/portfolioData';

test('deck index wraps forwards and backwards cleanly', () => {
  assert.equal(wrapIndex(0, 3), 0);
  assert.equal(wrapIndex(3, 3), 0);
  assert.equal(wrapIndex(-1, 3), 2);
  assert.equal(nextCardIndex(2, 3), 0);
  assert.equal(prevCardIndex(0, 3), 2);
});

test('formatDeckCounter pads single digits properly', () => {
  assert.equal(formatDeckCounter(0, 3), '01 / 03');
  assert.equal(formatDeckCounter(1, 3), '02 / 03');
  assert.equal(formatDeckCounter(2, 3), '03 / 03');
  assert.equal(formatDeckCounter(0, 0), '00 / 00');
});

test('toggleWorkSelection expands new item and collapses active item', () => {
  assert.equal(toggleWorkSelection(null, 'karisma-itpln-2026'), 'karisma-itpln-2026');
  assert.equal(toggleWorkSelection('karisma-itpln-2026', 'karisma-itpln-2026'), null);
  assert.equal(toggleWorkSelection('karisma-itpln-2026', 'himaka-visual-refresh'), 'himaka-visual-refresh');
});

test('shouldDismissCard triggers when drag offset or velocity exceeds threshold', () => {
  assert.equal(shouldDismissCard(100, 0), true);
  assert.equal(shouldDismissCard(-90, 0), true);
  assert.equal(shouldDismissCard(30, 500), true);
  assert.equal(shouldDismissCard(40, 120), false);
});

test('portfolio data satisfies expected section counts and updated copy', () => {
  assert.equal(WORK_ITEMS.length, 5);
  assert.equal(SERVICE_ITEMS.length, 5);
  assert.equal(CREDENTIAL_CARDS.length, 4);
  assert.equal(RECEIPT_ITEMS.length, 6);
  assert.deepEqual(SERVICE_ITEMS[3].tools, ['CapCut', 'Short-Form Video', 'Motion Transitions']);
  assert.equal(CREDENTIAL_CARDS[0].body.includes('GPA'), false);
  assert.equal(CREDENTIAL_CARDS[0].body.includes('3.46'), false);
});

test('contact form validation catches missing fields and builds WhatsApp & mailto URLs', () => {
  assert.ok(validateContactForm({ name: '', email: 'a@b.com', topic: 'Just Saying Hi', message: 'Hey' }));
  assert.ok(validateContactForm({ name: 'Budi', email: 'bad-email', topic: 'Just Saying Hi', message: 'Hey' }));
  assert.ok(validateContactForm({ name: 'Budi', email: 'budi@mail.com', topic: 'Just Saying Hi', message: '' }));
  assert.equal(
    validateContactForm({
      name: 'Budi',
      email: 'budi@mail.com',
      topic: 'Visual Branding & Identity',
      message: 'Need a brand refresh',
    }),
    null,
  );

  const waUrl = buildWhatsAppUrl({
    name: 'Budi',
    email: 'budi@mail.com',
    topic: 'Visual Branding & Identity',
    message: 'Need a brand refresh',
  });
  assert.ok(waUrl.startsWith('https://wa.me/6285953781745?s=p&text='));
  assert.ok(waUrl.includes(encodeURIComponent('Visual Branding & Identity')));

  const mailUrl = buildMailtoUrl({
    name: 'Budi',
    email: 'budi@mail.com',
    topic: 'Social Media & Campaign',
    message: 'Launch campaign',
  });
  assert.ok(mailUrl.startsWith('mailto:ramadhan.akmal906@gmail.com?subject='));
  assert.ok(mailUrl.includes(encodeURIComponent('Launch campaign')));
});
