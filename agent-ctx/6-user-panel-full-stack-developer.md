# Task 6-user-panel — full-stack-developer work record

## Task
Build the Player Hub (User Panel) for "Jungle of Destiny": a single `"use client"` component `UserPanel()` in `src/components/user-panel/user-panel.tsx` that renders a profile header plus 8 data-driven tabs (Overview, Missions, Inventory, Map, Crafting, Leaderboard, Friends, Chat) for the hard-coded player "EthanPrime".

## What was produced
- **File**: `/home/z/my-project/src/components/user-panel/user-panel.tsx` (~900 lines, replaced the stub).
- **Asset**: `/home/z/my-project/public/game/map.png` (AI-generated jungle treasure map, 1344×768).

## Key implementation decisions
- Hard-coded `PLAYER` constant at the top exactly as specified.
- Sub-components defined at module top-level (not inside `UserPanel`) so they don't remount on each render and so each tab can fetch independently via its own `useEffect`.
- Used the `Tabs` from shadcn/ui; Radix Tabs unmounts inactive content, so each tab fetches on first activation (good for perf).
- XP bar uses the `Progress` component with the indicator color overridden via `[&_[data-slot=progress-indicator]]:bg-gradient-to-r ... from-amber-500 to-amber-300` to make it gold.
- Inventory/recipe cards use the `rarityClass()` helper + `rarity-glow` utility (from globals.css) so legendary items get a colored glow.
- Chat auto-scroll: `useRef` on the scroll container + `useEffect` on `[messages, channel]` sets `scrollTop = scrollHeight`.
- Chat send: POSTs to `/api/chat`, appends `data.message` to state (the API returns `{ message }`), clears input, shows `toast.success`.
- All buttons (Track mission, Craft, Fast Travel, Message/Remove friend, Add Friend, Continue Game) fire `sonner` toasts.

## APIs used (all relative paths)
- `GET /api/missions` — Overview (story filter) + Missions tab.
- `GET /api/inventory` — Overview (achievements), Inventory (inventory), Crafting (recipes).
- `GET /api/leaderboard` — Leaderboard tab.
- `GET /api/players` — Friends tab (filter `isFriend`).
- `GET /api/chat` + `POST /api/chat` — Chat tab.

## Verification
- `bunx eslint src/components/user-panel/user-panel.tsx` → **EXIT 0** (no lint errors in my file).
- The `bun run lint` failure is in `src/components/admin-panel/admin-panel.tsx` (a `react-hooks/set-state-in-effect` issue) — not my file, not my task.
- Dev server recompiles cleanly and `GET /` returns HTTP 200 with the new file in place.

## Handoff notes for downstream agents
- The Player Hub depends on these existing exports: `RarityBadge`, `DifficultyBadge`, `MissionTypeBadge`, `StatusBadge`, `GoldDivider` from `@/components/game/badges`; `RARITY_TEXT`, `timeAgo`, `formatNumber`, `rarityClass`, `Rarity` type from `@/lib/types`. Do not remove or rename these.
- The Map tab references `/game/map.png` — keep this asset in `public/game/`.
- The player identity "EthanPrime" is hard-coded in this component and also used as the leaderboard highlight key and the chat POST `playerName`. If the identity changes elsewhere, update the `PLAYER` constant here.
