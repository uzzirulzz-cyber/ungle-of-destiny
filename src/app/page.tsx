"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Shield, Gamepad2, Menu, X, Circle, Twitter, Youtube, Github, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LandingHome } from "@/components/landing/landing-home";
import { UserPanel } from "@/components/user-panel/user-panel";
import { AdminPanel } from "@/components/admin-panel/admin-panel";
import { AdminLogin } from "@/components/admin-panel/admin-login";
import { LiveMode } from "@/components/live-mode/live-mode";
import { useAdminAuth } from "@/lib/admin-auth-store";

type Section = "home" | "play" | "admin" | "live";

const NAV: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Home", icon: Leaf },
  { id: "live", label: "Live Mode", icon: Flame },
  { id: "play", label: "Player Hub", icon: Gamepad2 },
  { id: "admin", label: "Admin", icon: Shield },
];

export default function Home() {
  const [section, setSection] = useState<Section>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const adminAuthed = useAdminAuth((s) => s.isAuthenticated);
  const adminUser = useAdminAuth((s) => s.user);
  const adminLogout = useAdminAuth((s) => s.logout);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [section]);

  const go = useCallback((s: Section) => {
    setSection(s);
    setMobileOpen(false);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-emerald-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-amber-500/8 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-700/8 blur-[120px]" />
      </div>

      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-border/60 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button onClick={() => go("home")} className="group flex items-center gap-2.5">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg emerald-gradient shadow-lg shadow-emerald-900/40">
              <Leaf className="h-5 w-5 text-emerald-950" />
              <span className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/20" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-black uppercase tracking-[0.18em] text-foreground">
                Jungle<span className="text-amber-400">of</span>Destiny
              </span>
              <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                Action · Adventure · RPG
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              const active = section === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg border border-emerald-500/30 bg-emerald-500/10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 sm:flex">
              <Circle className="h-2 w-2 fill-emerald-400 text-emerald-400 animate-pulse-glow" />
              <span className="text-xs font-semibold text-emerald-300">4,592 Online</span>
            </div>
            <Button
              onClick={() => go("play")}
              size="sm"
              className="hidden gold-gradient text-amber-950 hover:opacity-90 sm:inline-flex"
            >
              Play Now
            </Button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border/60 md:hidden"
            >
              <nav className="flex flex-col gap-1 p-3">
                {NAV.map((item) => {
                  const active = section === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => go(item.id)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                        active ? "bg-emerald-500/10 text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
                <Button
                  onClick={() => go("play")}
                  className="mt-1 gold-gradient text-amber-950 hover:opacity-90"
                >
                  Play Now
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {section === "home" && <LandingHome onPlay={() => go("play")} onAdmin={() => go("admin")} />}
            {section === "live" && <LiveMode />}
            {section === "play" && <UserPanel />}
            {section === "admin" && (adminAuthed ? <AdminPanel /> : <AdminLogin />)}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer (sticky to bottom) */}
      <footer className="mt-auto border-t border-border/60 bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg emerald-gradient">
                  <Leaf className="h-4 w-4 text-emerald-950" />
                </span>
                <span className="text-sm font-black uppercase tracking-[0.18em]">
                  Jungle<span className="text-amber-400">of</span>Destiny
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                A cinematic action-adventure survival RPG. Uncover the secrets of a forgotten civilization.
              </p>
            </div>
            <FooterCol title="Game" links={["Story", "Characters", "Gameplay", "Features", "Roadmap"]} />
            <FooterCol title="Community" links={["Discord", "Forums", "Leaderboards", "Creators", "Support"]} />
            <FooterCol title="Company" links={["About", "Careers", "Press Kit", "Privacy", "Terms"]} />
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Jungle of Destiny Studios. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Youtube, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-emerald-300">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
