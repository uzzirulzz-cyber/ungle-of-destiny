"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AdBannerProps {
  slot?: string;
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  className?: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const PUBLISHER_ID = "pub-8143075550797983";

/**
 * Google AdSense ad unit.
 * In production (approved domain), pushes to adsbygoogle.
 * In preview/dev, shows a styled "Sponsored" placeholder so the layout is visible.
 */
export function AdBanner({ slot = "0000000000", format = "auto", className, label = "Sponsored" }: AdBannerProps) {
  const insRef = useRef<HTMLModElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // no-op — AdSense not loaded
    }
    // detect fill after a short delay
    const t = setTimeout(() => {
      if (insRef.current && insRef.current.clientHeight > 30) {
        setFilled(true);
      }
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/60 bg-card/40 backdrop-blur-sm",
        format === "horizontal" ? "min-h-[90px]" : format === "vertical" ? "min-h-[250px]" : "min-h-[120px]",
        className,
      )}
    >
      <ins
        ref={insRef}
        className="adsbygoogle block min-h-[90px]"
        style={{ display: "block" }}
        data-ad-client={`ca-${PUBLISHER_ID}`}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      {!filled && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400/70">
            {label}
          </span>
          <p className="text-[10px] text-muted-foreground/60">
            Ad space · {format}
          </p>
          <p className="text-[9px] text-muted-foreground/40">Google AdSense · {PUBLISHER_ID}</p>
        </div>
      )}
    </div>
  );
}
