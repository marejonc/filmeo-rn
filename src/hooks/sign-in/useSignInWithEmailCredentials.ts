import createRequestToken from "@/src/data/sign-in/createRequestToken";
import createUserSession from "@/src/data/sign-in/createUserSession";
import { saveSessionId } from "@/src/data/sign-in/handleSessionId";
import validateTokenWithEmail from "@/src/data/sign-in/validateTokenWithEmail";
import AuthSession from "@/src/domain/sign-in/authSession";
import useBoundStore from "@/src/store/useBoundStore";

export default async function useSignInWithEmailCredentials(
  email: string,
  password: string
): Promise<AuthSession> {
  try {
    const requestToken = await createRequestToken();
    console.log("[useSignInWithEmailCredentials] Request token created:", requestToken);

    const isValid = await validateTokenWithEmail(email, password, requestToken.requestToken);
    console.log("[useSignInWithEmailCredentials] Token validation result:", isValid);

    const session = await createUserSession(requestToken.requestToken);
    console.log("[useSignInWithEmailCredentials] User session created:", session);

    await saveSessionId(session.sessionId);
    await useBoundStore.getState().setSessionID(session.sessionId);
    console.log("[useSignInWithEmailCredentials] Session saved to secure storage");

    return session;
  } catch (error) {
    console.log("[useSignInWithEmailCredentials] Error signing in with email credentials:", error);
    return AuthSession.empty();
  }
}
