/**
 * Firebase error codes → messages a human understands.
 * Full list: https://firebase.google.com/docs/reference/js/auth#autherrorcodes
 */
export const FIREBASE_AUTH_ERRORS: Record<string, string> = {
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in instead.',
  'auth/invalid-email': "That email address doesn't look right.",
  'auth/weak-password': 'Password is too weak. Use at least 8 characters with letters and numbers.',
  'auth/invalid-credential': 'Wrong email or password. Please try again.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/too-many-requests': 'Too many attempts. Take a short break and try again.',
  'auth/network-request-failed': "Can't reach the server. Check your internet connection.",
  'auth/popup-blocked': 'Your browser blocked the Google popup. Allow popups for this site.',
  'auth/account-exists-with-different-credential':
    'This email is already linked to another sign-in method. Log in with email and password.',
};

/** Errors that mean "the user changed their mind": show nothing. */
export const SILENT_FIREBASE_ERRORS: ReadonlySet<string> = new Set([
  'auth/popup-closed-by-user',
  'auth/cancelled-popup-request',
]);
