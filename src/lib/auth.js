const AUTH_KEY = 'cirrus:isLoggedIn';
const INTENT_KEY = 'cirrus:pendingIntent';
const SUBSCRIPTION_KEY = 'cirrus:subscription';

export function isLoggedIn() {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(AUTH_KEY) === '1';
}

export function setLoggedIn(value) {
  if (typeof window === 'undefined') return;
  if (value) {
    window.localStorage.setItem(AUTH_KEY, '1');
  } else {
    window.localStorage.removeItem(AUTH_KEY);
    // This demo has no real multi-account backend — subscription is just a
    // localStorage record, not tied to a specific user. Clear it on logout
    // so the next login (same browser, different "account") doesn't inherit
    // a stranger's subscription.
    window.localStorage.removeItem(SUBSCRIPTION_KEY);
  }
}

export function savePendingIntent(intent) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(INTENT_KEY, JSON.stringify(intent));
}

export function consumePendingIntent() {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(INTENT_KEY);
  window.localStorage.removeItem(INTENT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getSubscription() {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(SUBSCRIPTION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setSubscription(subscription) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription));
}

export function clearSubscription() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SUBSCRIPTION_KEY);
}
