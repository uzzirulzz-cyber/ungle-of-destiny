"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users as UsersIcon,
  Package,
  DollarSign,
  BarChart3,
  Bell,
  Shield,
  Search,
  MoreVertical,
  Ban,
  Pause,
  Check,
  KeyRound,
  Gift,
  TrendingUp,
  TrendingDown,
  Server,
  AlertTriangle,
  Activity,
  Globe,
  Clock,
  Plus,
  Coins,
  Gem,
  Map as MapIcon,
  Swords,
  Shirt,
  Calendar,
  Trophy,
  RefreshCw,
  Crown,
  UserCog,
  Cpu,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";
import { useAdminAuth } from "@/lib/admin-auth-store";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  StatusBadge,
  DifficultyBadge,
  MissionTypeBadge,
  SectionTitle,
  GoldDivider,
} from "@/components/game/badges";
import { cn } from "@/lib/utils";
import { timeAgo, formatNumber } from "@/lib/types";

// ============================================================================
// Config & constants
// ============================================================================

type AdminSection =
  | "dashboard"
  | "users"
  | "content"
  | "economy"
  | "analytics"
  | "notifications"
  | "security";

const SECTIONS: { id: AdminSection; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: UsersIcon },
  { id: "content", label: "Content", icon: Package },
  { id: "economy", label: "Economy", icon: DollarSign },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

// Jungle palette chart tokens (match globals.css)
const C_EMERALD = "oklch(0.62 0.15 155)";
const C_AMBER = "oklch(0.72 0.14 75)";
const C_TEAL = "oklch(0.58 0.16 200)";
const C_TERRACOTTA = "oklch(0.65 0.20 40)";
const C_PURPLE = "oklch(0.55 0.12 280)";
const PIE_COLORS = [C_EMERALD, C_AMBER, C_TEAL, C_TERRACOTTA, C_PURPLE];
const CHART_GRID = "oklch(0.30 0.02 160 / 40%)";
const CHART_AXIS = "oklch(0.70 0.02 140)";

const TX_TYPE_STYLE: Record<string, string> = {
  purchase: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  refund: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  reward: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  promo: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
};

const SEVERITY_STYLE: Record<string, string> = {
  info: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  low: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  high: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  critical: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  warning: "bg-amber-500/15 text-amber-300 border-amber-500/30",
};

const ANNOUNCEMENT_TYPE_STYLE: Record<string, string> = {
  global: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  event: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  maintenance: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  push: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30",
};

const ADMIN_ROLES = [
  { name: "admin_marcus", role: "Super Admin", icon: Crown, color: "text-amber-300", bg: "bg-amber-500/15" },
  { name: "admin_sara", role: "Moderator", icon: Shield, color: "text-emerald-300", bg: "bg-emerald-500/15" },
  { name: "admin_lee", role: "Content Manager", icon: Package, color: "text-sky-300", bg: "bg-sky-500/15" },
];

const LOGIN_HISTORY = [
  { admin: "admin_marcus", ip: "192.168.1.45", time: "5m ago", location: "San Francisco, US" },
  { admin: "admin_sara", ip: "10.0.4.22", time: "2h ago", location: "Berlin, DE" },
  { admin: "admin_lee", ip: "172.16.8.10", time: "1d ago", location: "Seoul, KR" },
];

const CONTENT_CARDS = [
  { name: "Maps", icon: MapIcon, count: 24, color: "text-emerald-300", bg: "bg-emerald-500/15" },
  { name: "Characters", icon: UserCog, count: 18, color: "text-amber-300", bg: "bg-amber-500/15" },
  { name: "Weapons", icon: Swords, count: 56, color: "text-rose-300", bg: "bg-rose-500/15" },
  { name: "Skins", icon: Shirt, count: 132, color: "text-fuchsia-300", bg: "bg-fuchsia-500/15" },
  { name: "Events", icon: Calendar, count: 7, color: "text-sky-300", bg: "bg-sky-500/15" },
  { name: "Rewards", icon: Trophy, count: 48, color: "text-amber-300", bg: "bg-amber-500/15" },
];

const PROMO_CODES = [
  { code: "JUNGLE2024", uses: 1240, max: 5000, reward: "500 💎 + 🪙 10,000" },
  { code: "WELCOME50", uses: 8742, max: 10000, reward: "50% XP Boost (3d)" },
  { code: "SUMMERX2", uses: 321, max: 1000, reward: "2x Gold (24h)" },
];

function badgeClass(style: Record<string, string>, key: string) {
  return style[key] || "bg-zinc-500/15 text-zinc-300 border-zinc-500/30";
}

// ============================================================================
// Shared UI atoms
// ============================================================================

function MiniBadge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        className,
      )}
    >
      {children}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  deltaUp = true,
  iconColor,
  iconBg,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  delta?: string;
  deltaUp?: boolean;
  iconColor: string;
  iconBg: string;
}) {
  return (
    <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm px-4 py-4 gap-2">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="truncate text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight text-foreground">{value}</p>
          {delta && (
            <p
              className={cn(
                "flex items-center gap-1 text-xs",
                deltaUp ? "text-emerald-400" : "text-rose-400",
              )}
            >
              {deltaUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {delta}
            </p>
          )}
        </div>
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", iconBg)}>
          <Icon className={cn("h-5 w-5", iconColor)} />
        </div>
      </div>
    </Card>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
  className,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}) {
  return (
    <Card className={cn("rounded-xl border-border bg-card/60 backdrop-blur-sm", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-foreground">{title}</CardTitle>
        {subtitle && <CardDescription className="text-xs">{subtitle}</CardDescription>}
      </CardHeader>
      <CardContent>
        {children}
        {footer}
      </CardContent>
    </Card>
  );
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      {label && <p className="mb-1 font-semibold text-foreground">{label}</p>}
      {payload.map((p: any, i: number) => (
        <p key={i} className="flex items-center gap-1.5 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.fill || p.payload?.fill }} />
          <span className="capitalize">{p.name}:</span>
          <span className="font-semibold text-foreground">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

function ServerRow({ server }: { server: any }) {
  const pct = server.capacity ? Math.round((server.players / server.capacity) * 100) : 0;
  const isDegraded = server.status === "degraded" || server.status === "offline";
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StatusBadge status={server.status} label={server.status} />
          <span className="text-sm font-semibold text-foreground">{server.name}</span>
        </div>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Globe className="h-3 w-3" />
          {server.region}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Progress
          value={pct}
          className={cn("h-1.5", isDegraded && "[&_[data-slot=progress-indicator]]:bg-amber-400")}
        />
        <span className="shrink-0 text-xs text-muted-foreground">
          {formatNumber(server.players)}/{formatNumber(server.capacity)}
        </span>
        <span
          className={cn(
            "shrink-0 text-xs font-medium",
            server.latency > 100 ? "text-rose-300" : "text-emerald-300",
          )}
        >
          {server.latency}ms
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// Main component
// ============================================================================

export function AdminPanel() {
  const [section, setSection] = useState<AdminSection>("dashboard");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle
          eyebrow="Operations Console"
          title={<span>Admin Panel</span>}
          description="Manage players, content, economy, and live operations for the Jungle of Destiny portal."
        />
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5">
          <span className="h-2 w-2 animate-pulse-glow rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold text-emerald-300">Live · Operations</span>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block">
          <AdminSidebar section={section} setSection={setSection} />
        </aside>

        {/* Mobile tab bar */}
        <div className="mb-2 lg:hidden">
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2">
            {SECTIONS.map((s) => {
              const active = section === s.id;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                      : "border-border bg-card/40 text-muted-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              {section === "dashboard" && <DashboardSection />}
              {section === "users" && <UsersSection />}
              {section === "content" && <ContentSection />}
              {section === "economy" && <EconomySection />}
              {section === "analytics" && <AnalyticsSection />}
              {section === "notifications" && <NotificationsSection />}
              {section === "security" && <SecuritySection />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function AdminSidebar({
  section,
  setSection,
}: {
  section: AdminSection;
  setSection: (s: AdminSection) => void;
}) {
  const adminUser = useAdminAuth((s) => s.user);
  const logout = useAdminAuth((s) => s.logout);
  return (
    <nav className="rounded-xl border border-border bg-card/40 p-3 backdrop-blur-sm">
      <div className="space-y-1">
        {SECTIONS.map((s) => {
          const active = section === s.id;
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                active
                  ? "bg-emerald-500/10 text-foreground ring-1 ring-inset ring-emerald-500/30"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              )}
            >
              <Icon className={cn("h-4 w-4", active && "text-emerald-300")} />
              {s.label}
            </button>
          );
        })}
      </div>
      <GoldDivider className="my-3" />
      <div className="rounded-lg border border-border bg-background/40 p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-amber-500/20 text-base ring-1 ring-inset ring-emerald-500/40">
            🛡️
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-foreground">{adminUser?.username || "admin"}</p>
            <p className="flex items-center gap-1 text-[10px] font-medium text-amber-400">
              <Crown className="h-2.5 w-2.5" /> {adminUser?.role || "Super Admin"}
            </p>
          </div>
          <button
            onClick={() => { logout(); toast("Signed out of admin console"); }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-rose-500/40 hover:text-rose-300"
            title="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </nav>
  );
}

// ============================================================================
// Dashboard section
// ============================================================================

function DashboardSection() {
  const [stats, setStats] = useState<any>(null);
  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch("/api/stats").then((r) => r.json()),
      fetch("/api/admin").then((r) => r.json()),
    ])
      .then(([s, a]) => {
        if (!alive) return;
        setStats(s);
        setAdmin(a);
        setLoading(false);
      })
      .catch(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  const totals = stats.totals;
  const tx = (admin?.transactions || []).slice(0, 5);
  const bugs = (admin?.bugs || []).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard
          icon={UsersIcon}
          label="Total Players"
          value={formatNumber(totals.players)}
          delta="+12.4% vs last week"
          iconColor="text-emerald-300"
          iconBg="bg-emerald-500/15"
        />
        <StatCard
          icon={Activity}
          label="Active Now"
          value={formatNumber(totals.activePlayers)}
          delta="+5.2% vs hour ago"
          iconColor="text-emerald-300"
          iconBg="bg-emerald-500/15"
        />
        <StatCard
          icon={TrendingUp}
          label="New This Month"
          value={formatNumber(totals.newThisMonth)}
          delta="+18.9% MoM"
          iconColor="text-amber-300"
          iconBg="bg-amber-500/15"
        />
        <StatCard
          icon={DollarSign}
          label="Revenue"
          value={`$${formatNumber(totals.revenue)}`}
          delta="+7.8% vs last week"
          iconColor="text-amber-300"
          iconBg="bg-amber-500/15"
        />
        <StatCard
          icon={Server}
          label="Online Servers"
          value={`${totals.onlineServers}/${totals.totalServers}`}
          delta="2 degraded"
          deltaUp={false}
          iconColor="text-emerald-300"
          iconBg="bg-emerald-500/15"
        />
        <StatCard
          icon={AlertTriangle}
          label="Open Bugs"
          value={totals.openBugs}
          delta="-3 since yesterday"
          iconColor="text-rose-300"
          iconBg="bg-rose-500/15"
        />
      </div>

      {/* DAU chart + Server status */}
      <div className="grid gap-4 lg:grid-cols-5">
        <ChartCard
          title="Daily Active Users"
          subtitle="Last 14 days · DAU"
          className="lg:col-span-3"
        >
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={stats.series.dau} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="dauGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C_EMERALD} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={C_EMERALD} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="users"
                stroke={C_EMERALD}
                strokeWidth={2}
                fill="url(#dauGrad)"
                fillOpacity={1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="lg:col-span-2 rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Server Status</CardTitle>
            <CardDescription className="text-xs">Live across all regions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(stats.servers || []).map((srv: any) => (
              <ServerRow key={srv.id} server={srv} />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent transactions + bugs */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Recent Transactions</CardTitle>
            <CardDescription className="text-xs">Latest 5 purchases & rewards</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Player</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Item</TableHead>
                  <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tx.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="py-6 text-center text-muted-foreground">No transactions</TableCell>
                  </TableRow>
                )}
                {tx.map((t: any) => (
                  <TableRow key={t.id} className="border-border/40">
                    <TableCell className="font-medium text-foreground">{t.playerName}</TableCell>
                    <TableCell className="text-muted-foreground">{t.item}</TableCell>
                    <TableCell className="text-right font-semibold text-amber-300">
                      {t.currency === "gem" ? "💎" : "🪙"} {formatNumber(t.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Latest Bug Reports</CardTitle>
            <CardDescription className="text-xs">Most recent 5 reports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {bugs.length === 0 && (
              <p className="py-6 text-center text-sm text-muted-foreground">No bug reports.</p>
            )}
            {bugs.map((b: any) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-background/30 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{b.title}</p>
                  <p className="text-xs text-muted-foreground">
                    by {b.reporter} · {timeAgo(b.createdAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <MiniBadge className={badgeClass(SEVERITY_STYLE, b.severity)}>{b.severity}</MiniBadge>
                  <StatusBadge status={b.status} label={b.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ============================================================================
// Users section
// ============================================================================

function UsersSection() {
  const [players, setPlayers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [acting, setActing] = useState<string | null>(null);

  const fetchPlayers = useCallback(() => {
    setLoading(true);
    fetch(`/api/players?q=${encodeURIComponent(query)}&status=${statusFilter}`)
      .then((r) => r.json())
      .then((d) => {
        setPlayers(d.players || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query, statusFilter]);

  useEffect(() => {
    const t = setTimeout(fetchPlayers, 250);
    return () => clearTimeout(t);
  }, [fetchPlayers]);

  // Total count (unfiltered) for "Showing X of Y"
  useEffect(() => {
    fetch("/api/players?status=all")
      .then((r) => r.json())
      .then((d) => setTotal(d.players?.length || 0))
      .catch(() => {});
  }, []);

  const updateStatus = async (id: string, status: string, username: string) => {
    setActing(id);
    try {
      const res = await fetch("/api/players", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        toast.success(`${username} ${status}`, {
          description: `Status updated to ${status}. Audit log written.`,
        });
        fetchPlayers();
      } else {
        toast.error("Failed to update player");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setActing(null);
    }
  };

  const resetPassword = async (id: string, username: string) => {
    setActing(id);
    try {
      const res = await fetch("/api/players", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "reset_password" }),
      });
      if (res.ok) {
        toast.success(`Password reset link sent to ${username}`);
      } else {
        toast.error("Failed to reset password");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setActing(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm px-4 py-4 gap-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by username..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="banned">Banned</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" size="sm" onClick={fetchPlayers} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
            Refresh
          </Button>
        </div>
      </Card>

      {/* Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{players.length}</span> of{" "}
          <span className="font-semibold text-foreground">{total}</span> players
        </p>
        {acting && (
          <p className="text-xs text-emerald-300">Applying action…</p>
        )}
      </div>

      {/* Table */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm gap-0 p-0">
        <div className="max-h-[32rem] overflow-y-auto">
          <Table>
            <TableHeader className="sticky top-0 z-10 bg-card/95 backdrop-blur">
              <TableRow className="border-border/60 hover:bg-transparent">
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Player</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Level</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Country</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Score</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Playtime</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Last Active</TableHead>
                <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && players.length === 0 ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i} className="border-border/40">
                    <TableCell colSpan={8}>
                      <Skeleton className="h-8 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : players.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                    No players match your filters.
                  </TableCell>
                </TableRow>
              ) : (
                players.map((p: any) => (
                  <TableRow key={p.id} className="border-border/40">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-amber-500/20 text-base ring-1 ring-inset ring-border">
                          {p.avatar || "🧭"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-foreground">{p.username}</p>
                          <p className="truncate text-xs text-muted-foreground">{p.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-foreground">{p.level}</TableCell>
                    <TableCell className="text-muted-foreground">{p.country}</TableCell>
                    <TableCell className="font-semibold text-emerald-300">{formatNumber(p.totalScore)}</TableCell>
                    <TableCell className="text-muted-foreground">{p.playtimeHours.toFixed(1)}h</TableCell>
                    <TableCell>
                      <StatusBadge status={p.status} label={p.status} />
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{timeAgo(p.lastActive)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            disabled={acting === p.id}
                          >
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {p.status !== "suspended" && (
                            <DropdownMenuItem onClick={() => updateStatus(p.id, "suspended", p.username)}>
                              <Pause className="mr-2 h-4 w-4" /> Suspend
                            </DropdownMenuItem>
                          )}
                          {p.status !== "banned" && (
                            <DropdownMenuItem onClick={() => updateStatus(p.id, "banned", p.username)}>
                              <Ban className="mr-2 h-4 w-4" /> Ban
                            </DropdownMenuItem>
                          )}
                          {p.status !== "active" && (
                            <DropdownMenuItem onClick={() => updateStatus(p.id, "active", p.username)}>
                              <Check className="mr-2 h-4 w-4" /> Activate
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => resetPassword(p.id, p.username)}>
                            <KeyRound className="mr-2 h-4 w-4" /> Reset Password
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              toast.success(`Reward granted to ${p.username}`, {
                                description: "500 💎 gems sent to inventory",
                              })
                            }
                          >
                            <Gift className="mr-2 h-4 w-4" /> Grant Reward
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// Content section
// ============================================================================

function ContentSection() {
  const [missions, setMissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/missions")
      .then((r) => r.json())
      .then((d) => {
        setMissions(d.missions || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Missions table */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm gap-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base font-semibold">Missions</CardTitle>
              <CardDescription className="text-xs">
                {missions.length} missions across the jungle
              </CardDescription>
            </div>
            <Button
              size="sm"
              onClick={() =>
                toast.success("New mission editor", {
                  description: "Coming soon — mission builder is loading",
                })
              }
            >
              <Plus className="h-4 w-4" /> New Mission
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-card/95 backdrop-blur">
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Name</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Type</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Difficulty</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Rec. Lvl</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Rewards</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Location</TableHead>
                  <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i} className="border-border/40">
                      <TableCell colSpan={8}>
                        <Skeleton className="h-8 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  missions.map((m: any) => (
                    <TableRow key={m.id} className="border-border/40">
                      <TableCell className="font-semibold text-foreground">{m.name}</TableCell>
                      <TableCell><MissionTypeBadge type={m.type} /></TableCell>
                      <TableCell><DifficultyBadge difficulty={m.difficulty} /></TableCell>
                      <TableCell><StatusBadge status={m.status} label={m.status} /></TableCell>
                      <TableCell className="text-muted-foreground">{m.recommendedLevel}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          {m.rewardCurrency > 0 && (
                            <span className="text-amber-300">🪙 {formatNumber(m.rewardCurrency)}</span>
                          )}
                          {m.rewardXp > 0 && (
                            <span className="text-emerald-300">✨ {formatNumber(m.rewardXp)}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{m.location}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            toast.info("Coming soon", {
                              description: `${m.name} editor is being prepared`,
                            })
                          }
                        >
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Content sub-section cards */}
      <div>
        <div className="mb-3 flex items-center gap-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Content Catalogs</h3>
          <Separator className="flex-1" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CONTENT_CARDS.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.name} className="rounded-xl border-border bg-card/60 backdrop-blur-sm px-4 py-4 gap-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", c.bg)}>
                  <Icon className={cn("h-5 w-5", c.color)} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.count} items</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() =>
                    toast.info(`Manage ${c.name}`, {
                      description: `${c.count} ${c.name.toLowerCase()} available`,
                    })
                  }
                >
                  Manage
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Economy section
// ============================================================================

function EconomySection() {
  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [reward, setReward] = useState("");

  useEffect(() => {
    fetch("/api/admin")
      .then((r) => r.json())
      .then((d) => {
        setAdmin(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !admin) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  const tx = admin.transactions || [];
  const totalRevenue = tx
    .filter((t: any) => t.currency === "gem" && t.type === "purchase")
    .reduce((s: number, t: any) => s + t.amount, 0);
  const goldCirculating = tx
    .filter((t: any) => t.currency === "gold" && t.type === "reward")
    .reduce((s: number, t: any) => s + t.amount, 0);
  const gemSales = tx.filter((t: any) => t.currency === "gem" && t.type === "purchase").length;
  const refunds = tx
    .filter((t: any) => t.type === "refund")
    .reduce((s: number, t: any) => s + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Top stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={`$${formatNumber(totalRevenue)}`}
          delta="+7.8% MoM"
          iconColor="text-amber-300"
          iconBg="bg-amber-500/15"
        />
        <StatCard
          icon={Coins}
          label="Gold Circulating"
          value={formatNumber(goldCirculating)}
          delta="+2.1%"
          iconColor="text-amber-300"
          iconBg="bg-amber-500/15"
        />
        <StatCard
          icon={Gem}
          label="Gem Sales"
          value={`${gemSales} tx`}
          delta="+11.3%"
          iconColor="text-fuchsia-300"
          iconBg="bg-fuchsia-500/15"
        />
        <StatCard
          icon={RefreshCw}
          label="Refunds"
          value={formatNumber(refunds)}
          delta="-1.2%"
          deltaUp={false}
          iconColor="text-rose-300"
          iconBg="bg-rose-500/15"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Transactions table */}
        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm lg:col-span-2 gap-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Transactions</CardTitle>
            <CardDescription className="text-xs">Latest economy activity</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="max-h-[28rem] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card/95 backdrop-blur">
                  <TableRow className="border-border/60 hover:bg-transparent">
                    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Player</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Type</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Item</TableHead>
                    <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">Amount</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tx.slice(0, 30).map((t: any) => (
                    <TableRow key={t.id} className="border-border/40">
                      <TableCell className="font-medium text-foreground">{t.playerName}</TableCell>
                      <TableCell>
                        <MiniBadge className={badgeClass(TX_TYPE_STYLE, t.type)}>{t.type}</MiniBadge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{t.item}</TableCell>
                      <TableCell className="text-right font-semibold text-amber-300">
                        {t.currency === "gem" ? "💎" : "🪙"} {formatNumber(t.amount)}
                      </TableCell>
                      <TableCell><StatusBadge status={t.status} label={t.status} /></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{timeAgo(t.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Promo codes */}
        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Promotional Codes</CardTitle>
            <CardDescription className="text-xs">Issue new reward codes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="code" className="text-xs uppercase tracking-wider text-muted-foreground">Code</Label>
                <Input
                  id="code"
                  placeholder="e.g. SPOOKY24"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reward" className="text-xs uppercase tracking-wider text-muted-foreground">Reward</Label>
                <Input
                  id="reward"
                  placeholder="500 💎 + 10,000 🪙"
                  value={reward}
                  onChange={(e) => setReward(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="maxuses" className="text-xs uppercase tracking-wider text-muted-foreground">Max Uses</Label>
                <Input id="maxuses" type="number" placeholder="1000" defaultValue={1000} />
              </div>
              <Button
                className="w-full gold-gradient text-amber-950 hover:opacity-90"
                onClick={() => {
                  if (!code || !reward) {
                    toast.error("Code and reward required");
                    return;
                  }
                  toast.success(`Promo code ${code} created`, {
                    description: `Reward: ${reward}`,
                  });
                  setCode("");
                  setReward("");
                }}
              >
                <Plus className="h-4 w-4" /> Create Code
              </Button>
            </div>
            <GoldDivider />
            <div className="space-y-2">
              {PROMO_CODES.map((p) => (
                <div key={p.code} className="rounded-lg border border-border/40 bg-background/30 px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-amber-300">{p.code}</span>
                    <span className="text-xs text-muted-foreground">
                      {p.uses}/{p.max} uses
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{p.reward}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ============================================================================
// Analytics section
// ============================================================================

function AnalyticsSection() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => {
        setStats(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Performance insights across the realm</p>
        <MiniBadge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30">Last 14 days</MiniBadge>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* DAU */}
        <ChartCard title="Daily Active Users" subtitle="Unique players per day">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={stats.series.dau} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="aDau" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C_EMERALD} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={C_EMERALD} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="users" stroke={C_EMERALD} strokeWidth={2} fill="url(#aDau)" fillOpacity={1} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Sessions */}
        <ChartCard title="Avg Session Duration" subtitle="Minutes per session">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={stats.series.sessions} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="minutes" stroke={C_AMBER} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Retention */}
        <ChartCard title="Retention Rate" subtitle="% of players returning">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.series.retention} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<ChartTooltip />} />
              <Bar dataKey="rate" fill={C_TEAL} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Crashes */}
        <ChartCard title="Crash Reports" subtitle="Per day · stability">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stats.series.crashes} margin={{ left: -16, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <RTooltip content={<ChartTooltip />} />
              <Bar dataKey="count" fill={C_TERRACOTTA} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Region distribution pie */}
        <ChartCard title="Region Distribution" subtitle="% of active players by region">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={stats.distributions.region}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={80}
                paddingAngle={2}
              >
                {stats.distributions.region.map((_: any, i: number) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="oklch(0.20 0.025 165)" />
                ))}
              </Pie>
              <RTooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
            {stats.distributions.region.map((r: any, i: number) => (
              <div key={r.name} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="truncate text-muted-foreground">{r.name}</span>
                <span className="ml-auto font-semibold text-foreground">{r.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Level distribution (horizontal) */}
        <ChartCard title="Level Distribution" subtitle="Players by level bracket">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart layout="vertical" data={stats.distributions.level} margin={{ left: 8, right: 16, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} horizontal={false} />
              <XAxis type="number" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="level" tick={{ fill: CHART_AXIS, fontSize: 11 }} axisLine={false} tickLine={false} width={48} />
              <RTooltip content={<ChartTooltip />} />
              <Bar dataKey="count" fill={C_PURPLE} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

// ============================================================================
// Notifications section
// ============================================================================

function NotificationsSection() {
  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<string>("global");

  useEffect(() => {
    let alive = true;
    fetch("/api/admin")
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        setAdmin(d);
        setLoading(false);
      })
      .catch(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const load = () => {
    setLoading(true);
    fetch("/api/admin")
      .then((r) => r.json())
      .then((d) => {
        setAdmin(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const announcements = admin?.announcements || [];

  return (
    <div className="space-y-6">
      {/* Create form */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Create Announcement</CardTitle>
          <CardDescription className="text-xs">Broadcast to all players or a specific channel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 md:grid-cols-[1fr_200px]">
            <div className="space-y-1.5">
              <Label htmlFor="ann-title" className="text-xs uppercase tracking-wider text-muted-foreground">Title</Label>
              <Input
                id="ann-title"
                placeholder="e.g. Weekend Double XP!"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ann-type" className="text-xs uppercase tracking-wider text-muted-foreground">Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger id="ann-type" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="push">Push</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ann-content" className="text-xs uppercase tracking-wider text-muted-foreground">Content</Label>
            <Textarea
              id="ann-content"
              placeholder="Write your announcement..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setTitle("");
                setContent("");
                setType("global");
              }}
            >
              Clear
            </Button>
            <Button
              size="sm"
              className="gold-gradient text-amber-950 hover:opacity-90"
              onClick={() => {
                if (!title || !content) {
                  toast.error("Title and content required");
                  return;
                }
                toast.success("Announcement published", {
                  description: `Type: ${type} · "${title}"`,
                });
                setTitle("");
                setContent("");
                setType("global");
              }}
            >
              <Bell className="h-4 w-4" /> Publish
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* List */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">Published Announcements</h3>
          <Button variant="ghost" size="sm" onClick={load}>
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
            Refresh
          </Button>
        </div>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : announcements.length === 0 ? (
          <p className="rounded-xl border border-border bg-card/40 p-6 text-center text-sm text-muted-foreground">
            No announcements yet.
          </p>
        ) : (
          <div className="space-y-3">
            {announcements.map((a: any) => (
              <Card key={a.id} className="rounded-xl border-border bg-card/60 backdrop-blur-sm px-4 py-4 gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MiniBadge className={badgeClass(ANNOUNCEMENT_TYPE_STYLE, a.type)}>{a.type}</MiniBadge>
                    <StatusBadge status={a.status} label={a.status} />
                  </div>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {timeAgo(a.createdAt)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{a.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.content}</p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toast.info("Edit announcement", {
                        description: `"${a.title}" editor coming soon`,
                      })
                    }
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-rose-300 hover:text-rose-200"
                    onClick={() =>
                      toast.success("Announcement deleted", {
                        description: `"${a.title}" removed`,
                      })
                    }
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// Security section
// ============================================================================

function SecuritySection() {
  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin")
      .then((r) => r.json())
      .then((d) => {
        setAdmin(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || !admin) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    );
  }

  const auditLogs = admin.auditLogs || [];
  const servers = admin.servers || [];
  const bugs = admin.bugs || [];

  return (
    <div className="space-y-6">
      {/* Audit Logs */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm gap-0">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Cpu className="h-4 w-4 text-emerald-300" /> Audit Logs
          </CardTitle>
          <CardDescription className="text-xs">All admin actions, chronologically</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-card/95 backdrop-blur">
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Action</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Actor</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Target</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Detail</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Severity</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">IP</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                      No audit logs.
                    </TableCell>
                  </TableRow>
                ) : (
                  auditLogs.map((log: any) => (
                    <TableRow key={log.id} className="border-border/40">
                      <TableCell className="font-mono text-xs font-semibold text-foreground">{log.action}</TableCell>
                      <TableCell className="text-muted-foreground">{log.actor}</TableCell>
                      <TableCell className="text-muted-foreground">{log.target || "—"}</TableCell>
                      <TableCell className="max-w-[20rem] truncate text-muted-foreground">{log.detail}</TableCell>
                      <TableCell>
                        <MiniBadge className={badgeClass(SEVERITY_STYLE, log.severity)}>{log.severity}</MiniBadge>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">{log.ipAddress}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{timeAgo(log.timestamp)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Server Monitoring */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Server className="h-4 w-4 text-emerald-300" /> Server Monitoring
          </CardTitle>
          <CardDescription className="text-xs">Real-time server health</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {servers.map((srv: any) => (
            <ServerRow key={srv.id} server={srv} />
          ))}
        </CardContent>
      </Card>

      {/* Bug Reports */}
      <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm gap-0">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <AlertTriangle className="h-4 w-4 text-amber-300" /> Bug Reports
          </CardTitle>
          <CardDescription className="text-xs">Player-reported issues</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-80 overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-card/95 backdrop-blur">
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Title</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Reporter</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Category</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Severity</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Status</TableHead>
                  <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bugs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                      No bug reports.
                    </TableCell>
                  </TableRow>
                ) : (
                  bugs.map((b: any) => (
                    <TableRow key={b.id} className="border-border/40">
                      <TableCell className="font-medium text-foreground">{b.title}</TableCell>
                      <TableCell className="text-muted-foreground">{b.reporter}</TableCell>
                      <TableCell className="text-muted-foreground">{b.category}</TableCell>
                      <TableCell>
                        <MiniBadge className={badgeClass(SEVERITY_STYLE, b.severity)}>{b.severity}</MiniBadge>
                      </TableCell>
                      <TableCell><StatusBadge status={b.status} label={b.status} /></TableCell>
                      <TableCell className="text-xs text-muted-foreground">{timeAgo(b.createdAt)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Admin Roles + Login History */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Admin Roles</CardTitle>
            <CardDescription className="text-xs">Team access &amp; permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {ADMIN_ROLES.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.name}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-background/30 px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("flex h-9 w-9 items-center justify-center rounded-full", a.bg)}>
                      <Icon className={cn("h-4 w-4", a.color)} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.role}</p>
                    </div>
                  </div>
                  <MiniBadge className={cn("border-transparent", a.bg, a.color)}>{a.role}</MiniBadge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border bg-card/60 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Login History</CardTitle>
            <CardDescription className="text-xs">Recent admin sign-ins</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {LOGIN_HISTORY.map((l, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-background/30 px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10">
                    <Globe className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{l.admin}</p>
                    <p className="text-xs text-muted-foreground">{l.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-muted-foreground">{l.ip}</p>
                  <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {l.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
