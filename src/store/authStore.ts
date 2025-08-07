import { clearSessionId, getSessionId } from "@/src/data/sign-in/handleSessionId";
import { StateCreator } from "zustand";

export interface AuthSlice {
  sessionID: string | null;
  setSessionID: (sessionID: string | null) => Promise<void>;
  clearSession: () => Promise<void>;
  loadSession: () => Promise<void>;
}

const createAuthSlice: StateCreator<AuthSlice> = (set) => ({
  sessionID: null,
  setSessionID: async (sessionID) => {
    try {
      set({ sessionID });
    } catch (error) {
      console.log("[authStore] Error setting session ID:", error);
    }
  },
  clearSession: async () => {
    try {
      await clearSessionId();
      set({ sessionID: null });
    } catch (error) {
      console.log("[authStore] Error clearing session:", error);
    }
  },
  loadSession: async () => {
    try {
      const sessionID = await getSessionId();
      set({ sessionID });
    } catch (error) {
      console.log("[authStore] Error loading session:", error);
    }
  },
});

export default createAuthSlice;
