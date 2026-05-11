import type {
  CropHistoryItem,
  FarmerProfile,
  Language,
  ScanHistoryItem,
} from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  // User
  currentUser: { name: string; isGuest: boolean } | null;
  setCurrentUser: (user: { name: string; isGuest: boolean } | null) => void;

  // Profile
  profile: FarmerProfile | null;
  setProfile: (profile: FarmerProfile) => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // History
  scanHistory: ScanHistoryItem[];
  addScanHistory: (item: ScanHistoryItem) => void;
  clearScanHistory: () => void;

  cropHistory: CropHistoryItem[];
  addCropHistory: (item: CropHistoryItem) => void;
  clearCropHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      setCurrentUser: (user) => set({ currentUser: user }),

      profile: null,
      setProfile: (profile) => set({ profile }),

      language: "en",
      setLanguage: (language) => set({ language }),

      scanHistory: [],
      addScanHistory: (item) =>
        set((state) => ({
          scanHistory: [item, ...state.scanHistory].slice(0, 50),
        })),
      clearScanHistory: () => set({ scanHistory: [] }),

      cropHistory: [],
      addCropHistory: (item) =>
        set((state) => ({
          cropHistory: [item, ...state.cropHistory].slice(0, 50),
        })),
      clearCropHistory: () => set({ cropHistory: [] }),
    }),
    {
      name: "profarmer-store",
    },
  ),
);
