"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Shield, Lock, User, KeyRound, ArrowRight, Eye, EyeOff, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useAdminAuth } from "@/lib/admin-auth-store";

export function AdminLogin() {
  const login = useAdminAuth((s) => s.login);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast.error("Enter username and password");
      return;
    }
    setLoading(true);
    const result = await login(username.trim(), password);
    setLoading(false);
    if (result.ok) {
      toast.success("Welcome back, Admin", { description: "Access granted to operations console" });
    } else {
      toast.error("Access denied", { description: result.error || "Invalid credentials" });
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-emerald-600/15 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="overflow-hidden rounded-2xl border-border bg-card/70 backdrop-blur-xl">
          {/* Header */}
          <div className="relative h-28 overflow-hidden bg-gradient-to-br from-emerald-900/50 via-card to-amber-900/30">
            <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_120%,oklch(0.72_0.14_75/0.5),transparent_60%)]" />
            <div className="relative flex h-full flex-col items-center justify-center gap-1">
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl emerald-gradient shadow-lg shadow-emerald-900/50"
              >
                <Shield className="h-7 w-7 text-emerald-950" />
              </motion.div>
            </div>
          </div>

          <div className="p-7">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">Restricted Access</span>
              <h1 className="mt-1 text-2xl font-black text-foreground">Admin Console</h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Authorized personnel only. All access is logged.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Username */}
              <div className="space-y-1.5">
                <Label htmlFor="admin-user" className="flex items-center gap-1.5 text-xs">
                  <User className="h-3.5 w-3.5 text-emerald-400" />
                  Username
                </Label>
                <Input
                  id="admin-user"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  autoComplete="username"
                  autoFocus
                  className="h-11"
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="admin-pw" className="flex items-center gap-1.5 text-xs">
                  <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="admin-pw"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="h-11 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    tabIndex={-1}
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="h-11 w-full gap-2 gold-gradient text-amber-950 hover:opacity-90"
              >
                {loading ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Lock className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <Lock className="h-4 w-4" />
                )}
                {loading ? "Authenticating…" : "Sign In"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>

            {/* Hint */}
            <div className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-border/60 bg-background/40 p-2.5 text-center">
              <Leaf className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-[11px] text-muted-foreground">
                Jungle of Destiny · Operations Console
              </span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
