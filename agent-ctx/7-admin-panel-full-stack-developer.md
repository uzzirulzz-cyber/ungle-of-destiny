# Task ID: 7-admin-panel — Agent: full-stack-developer

## Task
Build the Admin Panel UI component for "Jungle of Destiny" — a single client component at
`src/components/admin-panel/admin-panel.tsx` with 7 sections (Dashboard, Users, Content,
Economy, Analytics, Notifications, Security) wired to the existing API routes.

## Work Log
1. Read `worklog.md` for project context (Next.js 16, dark jungle theme, Prisma-seeded data,
   API routes `/api/stats`, `/api/players`, `/api/missions`, `/api/admin`).
2. Inspected the existing stub `admin-panel.tsx`, the `game/badges.tsx` shared badge components,
   `src/lib/types.ts` (STATUS_STYLE, timeAgo, formatNumber), and all relevant shadcn/ui
   primitives (Card, Table, Select, DropdownMenu, Progress, etc.) to confirm exact prop APIs.
3. Verified `prisma/schema.prisma` field names for Player/Mission/Transaction/AuditLog/
   ServerStatus/BugReport/Announcement models so the table columns map to real data.
4. Verified the API response shapes by reading `app/api/{stats,players,missions,admin}/route.ts`
   to know exactly which keys are available (`totals`, `series.dau/sessions/retention/crashes`,
   `distributions.region/level`, `servers`, `players`, `missions`, `transactions`, `auditLogs`,
   `bugs`, `announcements`).
5. Wrote the full `AdminPanel` component (~1,500 lines, single file):
   - Responsive two-pane layout: sticky 240px sidebar (lg+) with admin profile chip
     (admin_marcus, Super Admin); horizontal scrollable tab bar on mobile.
   - `DashboardSection`: 6 stat cards (Total Players, Active Now, New This Month, Revenue,
     Online Servers, Open Bugs) + DAU AreaChart + Server Status list with Progress bars +
     Recent Transactions table + Latest Bug Reports list. Fetches `/api/stats` + `/api/admin`.
   - `UsersSection`: search Input (debounced 250ms) + status Select + Refresh button; full
     Table with avatar/username/email, level, country, score, playtime, status, last active,
     and a DropdownMenu with Suspend/Ban/Activate/Reset Password/Grant Reward. Suspend/Ban/
     Activate PATCH `/api/players` with `{id,status}` then refetch; Reset Password PATCHes
     `{id, action:"reset_password"}`; Grant Reward toasts via sonner. Scrollable
     `max-h-[32rem] overflow-y-auto` with sticky header. Shows "Showing X of Y players".
   - `ContentSection`: missions Table (name, type/difficulty/status badges, rec level, rewards
     with 🪙/✨, location, Edit button) + "New Mission" button. Plus a 6-card grid for Maps /
     Characters / Weapons / Skins / Events / Rewards with icons + counts + Manage buttons.
   - `EconomySection`: 4 stat cards (Total Revenue, Gold Circulating, Gem Sales, Refunds
     computed from `/api/admin` transactions) + scrollable transactions Table with type/amount
     badges + a Promotional Codes panel (code/reward/max-uses form + 3 example codes
     JUNGLE2024, WELCOME50, SUMMERX2).
   - `AnalyticsSection`: 6-card recharts grid — DAU AreaChart (emerald), Avg Session LineChart
     (amber), Retention BarChart (teal), Crashes BarChart (terracotta), Region PieChart
     (5-color palette with legend), Level Distribution horizontal BarChart (purple). Custom
     ChartTooltip. "Last 14 days" badge.
   - `NotificationsSection`: Create Announcement form (title/type/content) + Publish button
     that toasts success, plus a refreshable list of announcement cards with type/status
     badges, timestamps, Edit/Delete actions.
   - `SecuritySection`: Audit Logs scrollable Table (action/actor/target/detail/severity/IP/
     time), Server Monitoring grid (reusing `ServerRow`), Bug Reports Table, Admin Roles card
     (admin_marcus, admin_sara, admin_lee), Login History mini list (3 entries).
6. Used the jungle chart color tokens directly as oklch strings (emerald/amber/teal/terracotta/
   purple) for strokes/fills, with gradient fills for AreaCharts and `fillOpacity` styling.
7. Adhered to the visual style guide: `rounded-xl border-border bg-card/60 backdrop-blur-sm`
   cards, `text-xs uppercase tracking-wider text-muted-foreground` table headers, semantic
   tokens throughout, emerald/amber/rose accent colors, no indigo/blue.
8. Ran `bun run lint` — initial pass surfaced one `react-hooks/set-state-in-effect` error on
   `NotificationsSection` (calling `load()` which synchronously called `setLoading(true)`
   inside an effect). Refactored to inline the initial fetch in the effect (with `alive` flag)
   and extracted a non-hook `load()` function for the Refresh button. Re-ran lint — clean.
9. Verified dev server log shows `✓ Compiled in 163ms` and `GET / 200 in 289ms` after the
   edits — the page renders successfully with no runtime errors.

## Stage Summary
The Admin Panel is complete and lint-clean. It is a single `"use client"` component exporting
`AdminPanel()` (no props) that renders 7 fully-wired sections against the existing API routes.
All data is fetched live with `fetch` + `useEffect` and rendered into shadcn/ui tables, cards,
and recharts visualizations. The Users section's Suspend/Ban/Activate actions actually PATCH
`/api/players` and refetch the list. All "edit/create/delete" placeholder actions fire
`sonner` toasts. The component is responsive (sticky sidebar on lg, horizontal tab bar on
mobile), uses the jungle dark theme tokens, and matches the visual style guide. No new
dependencies were added — all imports resolve to the existing shadcn/ui set, lucide-react,
recharts, framer-motion, sonner, and the shared game badges/helpers.
