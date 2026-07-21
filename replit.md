# RescueAI

AI-powered emergency response platform that helps users survive the first critical minutes of any accident, disaster, or medical emergency.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, under `/api`)
- `pnpm --filter @workspace/rescue-ai run dev` — run the React frontend (Vite)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (auto-provisioned)
- Required env: `GEMINI_API_KEY` — Google Gemini API key for AI analysis

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, shadcn/ui, Framer Motion, Wouter routing, React Leaflet
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- AI: Google Gemini (`gemini-2.5-flash`) via user's own API key
- Validation: Zod, `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/emergencyReports.ts` — emergency history table schema
- `lib/db/src/schema/conversations.ts` + `messages.ts` — Gemini AI chat tables
- `artifacts/api-server/src/routes/emergency/` — AI analysis routes (text, image, voice)
- `artifacts/api-server/src/routes/history/` — emergency history CRUD
- `artifacts/api-server/src/routes/hospitals/` — nearby facilities (static demo data)
- `artifacts/api-server/src/routes/sos/` — SOS message generator
- `artifacts/api-server/src/routes/gemini/` — Gemini chat conversations
- `artifacts/api-server/src/lib/gemini.ts` — Gemini AI client + emergency analysis prompts
- `artifacts/rescue-ai/src/` — React frontend (pages, components, hooks)

## Architecture decisions

- **Gemini 2.5 Flash with JSON mode** — The emergency analysis prompt returns structured JSON via `responseMimeType: "application/json"` for reliable parsing without regex cleanup.
- **Voice = text analysis** — Voice input is transcribed in-browser via the Web Speech API (`SpeechRecognition`) and the transcript is sent to the same `/analyze-text` endpoint, avoiding server-side audio processing.
- **Static hospital data** — Nearby facilities are seeded as static demo data with realistic coordinates rather than calling a paid API. Easy to swap for Overpass API or Google Places in production.
- **No auth on first build** — All endpoints are public for hackathon/demo use. Add Clerk or Replit Auth to scope history per user in production.
- **SOS messages built server-side** — The SOS generator builds the shareable message on the server for consistency, returning a structured object the client renders and shares.

## Product

- **Home** — Landing page with hero, features, how-it-works, stats, FAQ
- **Emergency Dashboard** — Choose input mode (text / voice / image upload)
- **AI Analysis** — Severity badge, risk meter, first aid steps, do's & don'ts
- **First Aid Guide** — Detailed immediate steps, warning signs, timeline
- **Nearby Help** — Leaflet map with hospital/police/fire/shelter markers
- **SOS** — Generated SOS message with share/copy/call buttons
- **History** — Past emergency reports with severity, confidence, delete
- **Settings** — Dark mode, language, emergency contacts

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any OpenAPI spec change, always run `pnpm --filter @workspace/api-spec run codegen` before touching route handlers or frontend hooks.
- `GEMINI_API_KEY` must be set as a secret — the API server throws at startup if missing.
- Leaflet requires importing `leaflet/dist/leaflet.css` in the map component AND fixing the default marker icon via `L.Icon.Default.mergeOptions(...)`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `ai-integrations-gemini` skill for Gemini SDK usage patterns
