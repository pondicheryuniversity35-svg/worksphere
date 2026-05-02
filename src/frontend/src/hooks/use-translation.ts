import { useI18nStore } from "@/store/i18n-store";
import type { Language } from "@/types";
import { useEffect } from "react";

/**
 * Primary i18n hook. Loads translations on mount / language change and
 * returns a stable `t(key)` function. Safe to call from any component.
 */
export function useTranslation() {
  const { language, translations, isLoading, setLanguage, t } = useI18nStore();

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only run on mount to bootstrap translations
  useEffect(() => {
    if (Object.keys(translations).length === 0) {
      setLanguage(language);
    }
    // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only run on mount
  }, []); // intentionally empty — only run on mount to bootstrap translations

  return {
    t,
    language,
    isLoading,
    setLanguage,
    changeLanguage: (lang: Language) => setLanguage(lang),
  };
}
