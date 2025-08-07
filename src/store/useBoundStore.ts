import { create } from "zustand";
import createAuthSlice, { AuthSlice } from "./authStore";

const useBoundStore = create<AuthSlice>((...a) => ({
  ...createAuthSlice(...a),
}));

export default useBoundStore;
