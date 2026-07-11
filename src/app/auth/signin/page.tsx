import SignInClient from './SignInClient';
import { isGoogleAuthConfigured } from '@/lib/googleAuth';
import { isLocalAuthFallbackEnabled, LOCAL_AUTH_PASSWORD } from '@/lib/localAuth';

export default function SignInPage() {
  return (
    <SignInClient
      isGoogleConfigured={isGoogleAuthConfigured()}
      localAuthPassword={isLocalAuthFallbackEnabled() ? LOCAL_AUTH_PASSWORD : null}
    />
  );
}
