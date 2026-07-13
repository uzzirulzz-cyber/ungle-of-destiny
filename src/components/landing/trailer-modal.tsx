"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, Volume2, VolumeX, Maximize2, Film, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrailerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const TRAILER_SRC = "/game/trailer.mp4";

// Cinematic slideshow fallback (used if video not yet generated)
const SLIDES = [
  { img: "/game/hero-jungle.png", title: "JUNGLE OF DESTINY", sub: "An ancient jungle. A mysterious relic." },
  { img: "/game/temple.png", title: "FORGOTTEN TEMPLES", sub: "Uncover the secrets of a lost civilization." },
  { img: "/game/exotic-fighter.png", title: "THE EXOTIC FIGHTER", sub: "Her dance is deadly. Exotic. Unstoppable." },
  { img: "/game/snake-boss.png", title: "ANCIENT HORRORS", sub: "Predators, soldiers, and supernatural beasts." },
  { img: "/game/relic.png", title: "THE RELIC AWAITS", sub: "Trust becomes survival. Survival becomes love." },
  { img: "/game/stone-guardian.png", title: "THE FINAL GATE", sub: "Confront the ancient guardian. Claim your destiny." },
];

export function TrailerModal({ open, onOpenChange }: TrailerModalProps) {
  const [phase, setPhase] = useState<"intro" | "playing">("intro");
  const [videoOk, setVideoOk] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Check if video file exists
  useEffect(() => {
    if (!open) return;
    let alive = true;
    fetch(TRAILER_SRC, { method: "HEAD" })
      .then((r) => { if (alive) setVideoOk(r.ok); })
      .catch(() => { if (alive) setVideoOk(false); });
    return () => { alive = false; };
  }, [open]);

  // Slideshow fallback timer
  useEffect(() => {
    if (!open || phase !== "playing" || videoOk !== false) return;
    const t = setInterval(() => {
      setSlideIdx((i) => (i + 1) % SLIDES.length);
    }, 3500);
    return () => clearInterval(t);
  }, [open, phase, videoOk]);

  // Video time tracking
  useEffect(() => {
    if (!open || phase !== "playing" || videoOk !== true) return;
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress((v.currentTime / v.duration) * 100 || 0);
    const onEnd = () => { setPlaying(false); setProgress(100); };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, [open, phase, videoOk]);

  // Reset when closed — handled via close handler to avoid set-state-in-effect
  function handleClose() {
    setPhase("intro");
    setPlaying(false);
    setProgress(0);
    setSlideIdx(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    onOpenChange(false);
  }

  function togglePlay() {
    if (videoOk && videoRef.current) {
      if (playing) {
        videoRef.current.pause();
        setPlaying(false);
      } else {
        videoRef.current.play();
        setPlaying(true);
      }
    }
  }

  function startTrailer() {
    setPhase("playing");
    setPlaying(true);
    if (videoOk && videoRef.current) {
      videoRef.current.muted = muted;
      setTimeout(() => videoRef.current?.play().catch(() => {}), 100);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-black shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/60 text-foreground backdrop-blur-sm hover:bg-background/90"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Video container — 16:9 */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              {/* INTRO phase */}
              {phase === "intro" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <img
                    src="/game/hero-jungle.png"
                    alt="Trailer"
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60" />
                  <div className="relative z-10 flex flex-col items-center gap-5 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full gold-gradient shadow-lg shadow-amber-900/50"
                    >
                      <Film className="h-8 w-8 text-amber-950" />
                    </motion.div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">Official Trailer</span>
                      <h2 className="mt-1 text-3xl font-black text-foreground text-glow-amber sm:text-4xl">
                        JUNGLE OF DESTINY
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground">Action · Adventure · Romance · Survival RPG</p>
                    </div>
                    <button
                      onClick={startTrailer}
                      className="group flex items-center gap-3 rounded-full gold-gradient px-8 py-3 text-base font-bold text-amber-950 shadow-lg shadow-amber-900/40 transition-transform hover:scale-105"
                    >
                      <Play className="h-5 w-5 fill-amber-950" />
                      Watch Trailer
                      <span className="rounded border border-amber-950/30 px-1.5 py-0.5 text-[10px] font-bold">HD</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* PLAYING — real video */}
              {phase === "playing" && videoOk === true && (
                <video
                  ref={videoRef}
                  src={TRAILER_SRC}
                  className="h-full w-full object-cover"
                  playsInline
                  muted={muted}
                  onClick={togglePlay}
                />
              )}

              {/* PLAYING — cinematic slideshow fallback */}
              {phase === "playing" && videoOk === false && (
                <div className="absolute inset-0 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slideIdx}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      className="absolute inset-0"
                    >
                      <img src={SLIDES[slideIdx].img} alt="" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    </motion.div>
                  </AnimatePresence>
                  {/* Slide text */}
                  <div className="absolute bottom-20 left-0 right-0 z-10 px-8 text-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={slideIdx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.8 }}
                      >
                        <h3 className="text-2xl font-black text-foreground text-glow sm:text-4xl">
                          {SLIDES[slideIdx].title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{SLIDES[slideIdx].sub}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  {/* Slide dots */}
                  <div className="absolute bottom-14 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
                    {SLIDES.map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-1 rounded-full transition-all",
                          i === slideIdx ? "w-6 bg-amber-400" : "w-1.5 bg-white/30",
                        )}
                      />
                    ))}
                  </div>
                  {/* "TRAILER" watermark */}
                  <div className="absolute right-4 top-4 z-10 rounded border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/70 backdrop-blur-sm">
                    Trailer
                  </div>
                </div>
              )}

              {/* Loading state while checking video */}
              {phase === "playing" && videoOk === null && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="/game/hero-jungle.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
                  <Loader2 className="h-10 w-10 animate-spin text-amber-400" />
                </div>
              )}
            </div>

            {/* Controls bar */}
            {phase === "playing" && (
              <div className="flex items-center gap-3 bg-gradient-to-r from-black to-zinc-900 px-4 py-3">
                <button
                  onClick={togglePlay}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
                </button>
                <button
                  onClick={() => {
                    const newMuted = !muted;
                    setMuted(newMuted);
                    if (videoRef.current) videoRef.current.muted = newMuted;
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                {/* Progress bar */}
                <div className="flex-1">
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
                      style={{
                        width: videoOk ? `${progress}%` : `${((slideIdx + 1) / SLIDES.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-white/60">
                  {videoOk ? "Jungle of Destiny — Official Trailer" : `Cinematic Preview ${slideIdx + 1}/${SLIDES.length}`}
                </span>
                <button
                  onClick={() => {
                    if (videoRef.current) videoRef.current.requestFullscreen?.();
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
