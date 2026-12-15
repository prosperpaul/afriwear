import type { CartItem } from '@/types/product';

export interface CheckoutForm {
  email: string;
  firstName: string;
  lastName: string;
  country: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  phone: string;
  delivery: 'standard' | 'express';
  payment: 'card' | 'bank' | 'mobile' | 'paypal';
  notes: string;
  updates: boolean;
  // From account preferences (optional; not shown on the checkout form).
  currency?: string;
  contact?: 'email' | 'whatsapp';
}

export const emptyForm: CheckoutForm = {
  email: '',
  firstName: '',
  lastName: '',
  country: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  postcode: '',
  phone: '',
  delivery: 'standard',
  payment: 'card',
  notes: '',
  updates: false,
};

export const deliveryOptions = [
  {
    value: 'standard' as const,
    label: 'Standard delivery',
    text: 'Tracked delivery to your door. Usually the most affordable option.',
  },
  {
    value: 'express' as const,
    label: 'Express delivery',
    text: 'Faster courier delivery for when you need it for a date.',
  },
];

export const paymentOptions = [
  { value: 'card' as const, label: 'Card', text: 'We send you a secure online payment link.' },
  { value: 'bank' as const, label: 'Bank transfer', text: 'We send you our bank details.' },
  { value: 'mobile' as const, label: 'Mobile money', text: 'M-Pesa, MTN MoMo and similar, where available.' },
  { value: 'paypal' as const, label: 'PayPal', text: 'We send you a PayPal payment request.' },
];

// Short, readable order reference, e.g. "AW-7K3F9Q".
export function newOrderReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = '';
  for (let i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return `AW-${ref}`;
}

export const subtotalOf = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Plain-text order sent to AfriWear by email.
export function orderEmail(ref: string, form: CheckoutForm, items: CartItem[]): string {
  const delivery = deliveryOptions.find((d) => d.value === form.delivery)?.label;
  const payment = paymentOptions.find((p) => p.value === form.payment)?.label;
  const address = [
    form.address1,
    form.address2,
    [form.city, form.state, form.postcode].filter(Boolean).join(', '),
    form.country,
  ].filter(Boolean);

  return [
    `Order reference: ${ref}`,
    '',
    'ITEMS',
    ...items.map(
      (i) =>
        `- ${i.name} (${i.country}) | Size: ${i.size ?? 'to confirm'} | Qty: ${i.quantity} | $${i.price * i.quantity}`,
    ),
    '',
    `Subtotal: $${subtotalOf(items).toFixed(2)} (delivery to be confirmed)`,
    '',
    'CUSTOMER',
    `${form.firstName} ${form.lastName}`,
    form.email,
    form.phone,
    '',
    'DELIVERY ADDRESS',
    ...address,
    '',
    `Delivery: ${delivery}`,
    `Preferred payment: ${payment}`,
    ...(form.currency && form.currency !== 'USD' ? [`Would like to pay in: ${form.currency}`] : []),
    ...(form.contact === 'whatsapp' ? ['Prefers order updates by: WhatsApp'] : []),
    `Wants AfriWear updates: ${form.updates ? 'Yes' : 'No'}`,
    ...(form.notes.trim() ? ['', 'NOTES', form.notes.trim()] : []),
  ].join('\n');
}

// ---- The most recent order, kept for the confirmation page ----
// Stored in sessionStorage so the confirmation survives a refresh but not a
// new browser session.

export interface PlacedOrder {
  ref: string;
  placedAt: string; // ISO date
  form: CheckoutForm;
  items: CartItem[];
  body: string; // the email text
  emailSent: boolean; // customer confirmed they pressed send
}

const ORDER_KEY = 'afriwear-last-order';
// Orders placed on this device, newest first, shown in the account page.
const HISTORY_KEY = 'afriwear-orders';
const HISTORY_LIMIT = 20;

const isOrder = (o: unknown): o is PlacedOrder =>
  !!o && typeof (o as PlacedOrder).ref === 'string' && Array.isArray((o as PlacedOrder).items);

export function saveOrder(order: PlacedOrder): void {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // Storage unavailable: the confirmation page will show a fallback.
  }
  try {
    const history = loadOrderHistory().filter((o) => o.ref !== order.ref);
    localStorage.setItem(HISTORY_KEY, JSON.stringify([order, ...history].slice(0, HISTORY_LIMIT)));
  } catch {
    // History is a convenience only.
  }
}

export function loadOrderHistory(): PlacedOrder[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter(isOrder) : [];
  } catch {
    return [];
  }
}

// Make an older order the "current" one so the confirmation page can show it.
export function showOrder(order: PlacedOrder): void {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // Ignore.
  }
}

export function loadOrder(): PlacedOrder | null {
  try {
    const raw = sessionStorage.getItem(ORDER_KEY);
    const order: unknown = raw ? JSON.parse(raw) : null;
    return isOrder(order) ? order : null;
  } catch {
    return null;
  }
}
