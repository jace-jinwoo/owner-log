import { create } from "zustand";
import { persist } from "zustand/middleware";

type WriteState = {
  keyword: string;
  vibe: string;
  length: string;
  targetAudience: string;
  highlightMenu: string;
  extraPrompt: string;
  lastJobId?: string;
  lastPostId?: string;
  setField: <K extends keyof Omit<WriteState, "setField" | "reset">>(k: K, v: WriteState[K]) => void;
  reset: () => void;
};

const defaults = {
  keyword: "",
  vibe: "친근한",
  length: "보통",
  targetAudience: "",
  highlightMenu: "",
  extraPrompt: "",
};

export const useWriteStore = create<WriteState>()(
  persist(
    (set) => ({
      ...defaults,
      setField: (k, v) => set({ [k]: v }),
      reset: () => set(defaults),
    }),
    { name: "owner-log-write" },
  ),
);
