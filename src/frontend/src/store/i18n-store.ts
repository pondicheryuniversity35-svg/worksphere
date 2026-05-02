import type { Language } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type TranslationMap = Record<string, string>;

interface I18nState {
  language: Language;
  translations: TranslationMap;
  isLoading: boolean;
  setLanguage: (lang: Language) => Promise<void>;
  t: (key: string, params?: Record<string, string>) => string;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set, get) => ({
      language: "en",
      translations: {},
      isLoading: false,

      setLanguage: async (lang: Language) => {
        const current = get();
        // Avoid redundant re-fetches for same language with loaded translations
        if (
          lang === current.language &&
          Object.keys(current.translations).length > 0
        )
          return;
        set({ isLoading: true });
        try {
          const response = await fetch(`/locales/${lang}.json?v=${Date.now()}`);
          if (!response.ok) throw new Error(`Failed to load locale: ${lang}`);
          const translations: TranslationMap = await response.json();
          set({ language: lang, translations, isLoading: false });
        } catch {
          // On failure try to fetch English as fallback
          if (lang !== "en") {
            try {
              const fallback = await fetch("/locales/en.json");
              if (fallback.ok) {
                const translations: TranslationMap = await fallback.json();
                set({ language: "en", translations, isLoading: false });
                return;
              }
            } catch {
              /* ignore */
            }
          }
          set({ isLoading: false });
        }
      },

      t: (key: string, params?: Record<string, string>) => {
        const { translations } = get();
        let value = translations[key];
        // Graceful fallback: return a human-readable version of the key
        if (value === undefined) {
          const parts = key.split(".");
          value = parts[parts.length - 1].replace(/([A-Z])/g, " $1").trim();
        }
        if (params) {
          for (const [k, v] of Object.entries(params)) {
            value = value.replace(`{{${k}}}`, v);
          }
        }
        return value;
      },
    }),
    {
      name: "worksphere-i18n",
      partialize: (state) => ({ language: state.language }),
    },
  ),
);

/** Derived hook for language-only consumers */
export const useLanguage = () => useI18nStore((s) => s.language);
export const useSetLanguage = () => useI18nStore((s) => s.setLanguage);
