import { startAnalytics } from './analytics';

const CONSENT_KEY = 'cookieConsent';

const readChoice = (): string | null => {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
};

// Record the visitor's choice. Analytics loads only if they accept.
export const updateConsent = (hasConsent: boolean) => {
  try {
    localStorage.setItem(CONSENT_KEY, hasConsent ? 'accepted' : 'denied');
  } catch {
    // Storage unavailable: the choice applies to this visit only
  }
  if (hasConsent) startAnalytics();
};

// Check if user has made a consent choice
export const hasConsentChoice = (): boolean => readChoice() !== null;

// Get current consent status
export const getConsentStatus = (): boolean => readChoice() === 'accepted';
