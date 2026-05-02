import { usePwaStore } from "@/store/pwa-store";
import { useEffect, useRef } from "react";

/**
 * Registers the service worker and captures the beforeinstallprompt event.
 * Call this once at app root.
 */
export function usePwaInstall() {
  const { setDeferredPrompt, setInstalled } = usePwaStore();
  const registered = useRef(false);

  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator && !registered.current) {
      registered.current = true;
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          // Listen for updates
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            newWorker?.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                newWorker.postMessage({ type: "SKIP_WAITING" });
              }
            });
          });
        })
        .catch(() => {
          // SW registration is optional — app still works without it
        });
    }

    // Listen for install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    // Listen for standalone mode (already installed)
    const handleAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    // Check if already running in standalone
    const mq = window.matchMedia("(display-mode: standalone)");
    if (mq.matches) setInstalled(true);
    const handleMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setInstalled(true);
    };
    mq.addEventListener("change", handleMqChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
      mq.removeEventListener("change", handleMqChange);
    };
  }, [setDeferredPrompt, setInstalled]);
}

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
