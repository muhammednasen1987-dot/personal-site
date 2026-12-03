"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { SPRING_SNAPPY, useMotionReduced } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function CopyEmail({
  copyLabel,
  copiedLabel,
}: {
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const reduced = useMotionReduced();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(copyLabel, site.email);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={copy}
      aria-live="polite"
      className={cn(
        "transition-[background-color,border-color,color,box-shadow,transform] duration-200",
        copied &&
          "border-status-border bg-status-bg text-status-text hover:border-status-border hover:bg-status-bg"
      )}
    >
      <span className="relative inline-flex size-3.5 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
              transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
              className="inline-flex items-center justify-center"
            >
              <Check className="size-3.5 text-status-text" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.7 }}
              transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
              className="inline-flex items-center justify-center"
            >
              <Copy className="size-3.5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span>{copied ? copiedLabel : copyLabel}</span>
    </Button>
  );
}
