import nextEnv from '@next/env';

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const required = ['AUTH_SECRET', 'MONGODB_URI', 'NEXTAUTH_URL', 'NEXT_PUBLIC_APP_URL'];

const placeholders = [
  'replace-with-a-secure-random-value',
  'username:password',
  'cluster0.xxxxx.mongodb.net',
  'your-google-client-id',
  'your-google-client-secret',
];

const missing = required.filter((key) => !process.env[key]);
const placeholderValues = Object.entries(process.env)
  .filter(([key]) => key.includes('SECRET') || key.includes('URI') || key.includes('URL') || key.includes('CLIENT'))
  .filter(([, value]) => value && placeholders.some((placeholder) => value.includes(placeholder)))
  .map(([key]) => key);

if (missing.length || placeholderValues.length) {
  console.error('Environment validation failed.');
  if (missing.length) console.error(`Missing: ${missing.join(', ')}`);
  if (placeholderValues.length) console.error(`Still using placeholders: ${placeholderValues.join(', ')}`);
  process.exit(1);
}

console.log('Environment looks ready.');
