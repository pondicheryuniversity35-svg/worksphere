import type { BeforeInstallPromptEvent } from "@/hooks/use-pwa-install";
import { create } from "zustand";

interface PwaState {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
  isInstalling: boolean;
  setDeferredPrompt: (prompt: BeforeInstallPromptEvent | null) => void;
  setInstalled: (installed: boolean) => void;
  triggerInstall: () => Promise<void>;
}

export const usePwaStore = create<PwaState>((set, get) => ({
  deferredPrompt: null,
  isInstalled: false,
  isInstalling: false,

  setDeferredPrompt: (prompt) => set({ deferredPrompt: prompt }),
  setInstalled: (installed) => set({ isInstalled: installed }),

  triggerInstall: async () => {
    const { deferredPrompt } = get();
    if (!deferredPrompt) return;
    set({ isInstalling: true });
    try {
      await deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === "accepted") {
        set({ isInstalled: true, deferredPrompt: null });
      }
    } catch {
      // Prompt failed — ignore
    } finally {
      set({ isInstalling: false });
    }
  },
}));
