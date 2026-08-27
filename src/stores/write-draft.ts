import { create } from "zustand";

type WriteDraft = {
  keyword: string;
  tone: string;
  length: string;
  setKeyword: (v: string) => void;
  setTone: (v: string) => void;
  setLength: (v: string) => void;
};

export const useWriteDraft = create<WriteDraft>((set) => ({
  keyword: "",
  tone: "친근한",
  length: "보통",
  setKeyword: (keyword) => set({ keyword }),
  setTone: (tone) => set({ tone }),
  setLength: (length) => set({ length }),
}));
