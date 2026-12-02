"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck } from "lucide-react";
import type { FormState } from "@/lib/form-config";

export function FormStatus({ state }: { state: FormState }) {
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait">
        {state.status !== "idle" && state.message && (
          <motion.div
            key={state.message}
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <div
              className={`flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
                state.status === "success"
                  ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                  : "border-crimson/40 bg-crimson/10 text-[#ffd0d9]"
              }`}
            >
              {state.status === "success" ? (
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-300" aria-hidden />
              ) : (
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden />
              )}
              <p>{state.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
