export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function nextCardIndex(currentIndex: number, totalCards: number): number {
  return wrapIndex(currentIndex + 1, totalCards);
}

export function prevCardIndex(currentIndex: number, totalCards: number): number {
  return wrapIndex(currentIndex - 1, totalCards);
}

export function formatDeckCounter(currentIndex: number, totalCards: number): string {
  const safeTotal = Math.max(0, totalCards);
  if (safeTotal === 0) return '00 / 00';
  const current = String(wrapIndex(currentIndex, safeTotal) + 1).padStart(2, '0');
  const total = String(safeTotal).padStart(2, '0');
  return `${current} / ${total}`;
}

export function toggleWorkSelection(currentExpandedId: string | null, clickedId: string): string | null {
  return currentExpandedId === clickedId ? null : clickedId;
}

export function shouldDismissCard(offsetX: number, velocityX: number, threshold = 85): boolean {
  return Math.abs(offsetX) > threshold || Math.abs(velocityX) > 450;
}

export interface ContactFormData {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function validateContactForm(form: ContactFormData): string | null {
  if (!form.name.trim()) {
    return 'Please enter your name before sending.';
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (!form.message.trim()) {
    return 'Please write a short message about your project or idea.';
  }
  return null;
}

export function buildWhatsAppUrl(form: ContactFormData, baseUrl = 'https://wa.me/6285953781745?s=p'): string {
  const lines = [
    `Hi Akmal! I'm ${form.name.trim() || 'reaching out'} (${form.email.trim() || 'no email provided'}).`,
    `Topic: ${form.topic}`,
    '',
    form.message.trim() || "Let's collaborate!",
  ];
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoUrl(form: ContactFormData, recipient = 'ramadhan.akmal906@gmail.com'): string {
  const subject = `[Portfolio Inquiry] ${form.topic} — ${form.name.trim() || 'New Message'}`;
  const body = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Topic: ${form.topic}`,
    '',
    form.message.trim(),
  ].join('\n');
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

