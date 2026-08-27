"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type OnboardingState = {
  name: string;
  category: string;
  region: string;
  intro: string;
  menus: string[];
  targets: string[];
  strength: string;
  story: string;
  phone: string;
  parking: string;
  vibe: string;
  tone: string;
  length: string;
  useEmoji: boolean;
  forbidden: string;
  set: (partial: Partial<OnboardingState>) => void;
  reset: () => void;
};

const initial = {
  name: "",
  category: "",
  region: "",
  intro: "",
  menus: [""],
  targets: [] as string[],
  strength: "",
  story: "",
  phone: "",
  parking: "",
  vibe: "friendly",
  tone: "해요체",
  length: "보통",
  useEmoji: false,
  forbidden: "",
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initial,
      set: (partial) => set(partial),
      reset: () => set(initial),
    }),
    { name: "owner-log-onboarding" },
  ),
);
