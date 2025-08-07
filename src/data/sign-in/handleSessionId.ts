import * as SecureStore from "expo-secure-store";

const _userSessionKey = "rnPoc_userSession";

export async function saveSessionId(sessionId: string) {
  await SecureStore.setItemAsync(_userSessionKey, sessionId);
}

export async function getSessionId() {
  return await SecureStore.getItemAsync(_userSessionKey);
}

export async function clearSessionId() {
  await SecureStore.deleteItemAsync(_userSessionKey);
}
