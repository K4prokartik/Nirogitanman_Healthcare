const PLACEHOLDER_VALUES = new Set([
  'your-google-client-id.apps.googleusercontent.com',
  'your-google-client-secret',
]);

function hasRealValue(value: string | undefined) {
  return Boolean(value && !PLACEHOLDER_VALUES.has(value.trim()));
}

export function isGoogleAuthConfigured() {
  return hasRealValue(process.env.GOOGLE_CLIENT_ID) && hasRealValue(process.env.GOOGLE_CLIENT_SECRET);
}
