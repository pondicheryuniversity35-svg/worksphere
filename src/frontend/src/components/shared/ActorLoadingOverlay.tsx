import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { AnimatePresence, motion } from "motion/react";

export function ActorLoadingOverlay() {
  const { actor, isFetching } = useActor(createActor);
  const isLoading = isFetching || !actor;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="actor-loading-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          data-ocid="actor.loading_state"
          aria-live="polite"
          aria-label="Connecting to WorkSphere backend"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 flex flex-col items-center gap-6 px-10 py-10 rounded-2xl glass-card border border-border/60 shadow-2xl max-w-xs w-full"
          >
            {/* Logo mark */}
            <div className="relative flex items-center justify-center w-16 h-16">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/20 blur-lg" />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/15 border border-primary/30 flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  className="w-8 h-8 text-primary"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="6 3"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="5"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <path
                    d="M16 3 L16 8 M16 24 L16 29 M3 16 L8 16 M24 16 L29 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Text */}
            <div className="flex flex-col items-center gap-1.5 text-center">
              <h2 className="font-display font-semibold text-lg text-foreground">
                WorkSphere
              </h2>
              <p className="text-sm text-muted-foreground">
                Connecting to WorkSphere…
              </p>
            </div>

            {/* Spinner */}
            <div className="flex items-center gap-2">
              <Spinner />
              <span className="text-xs text-muted-foreground">Please wait</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Spinner() {
  return (
    <svg
      className="w-5 h-5 text-primary animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-80"
        d="M12 2 a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
