# Custom Pro-Kit Configurator

**High-Spin Table Tennis** — Professional paddle builder with real-time performance analytics, compatibility validation, and shareable builds.

---

## Overview

An interactive full-stack application that lets competitive table tennis players configure professional rackets by selecting a blade and two rubbers. The app calculates composite performance stats in real time, enforces ITTF-compliant equipment rules, and allows saving and sharing builds via unique URLs.

---

## Features

- **Interactive Paddle Builder** — Select 1 blade, 1 red (forehand) rubber, 1 black (backhand) rubber
- **Real-Time Performance Engine** — Speed, Spin, Control calculated with weighted formula (blade 40%, each rubber 30%)
- **Compatibility Validation** — 5 rule engine: color rules, duplicate rubber prevention, blade-rubber type matching, defensive blade restrictions, carbon blade restrictions
- **Equipment Catalog** — 12 professional blades + 18 rubbers from Butterfly, Stiga, Donic, Nittaku, Tibhar, Yasaka, Xiom
- **Save & Share** — Unique 8-character slug URLs for every saved build
- **Responsive UI** — Mobile-first, sticky summary panel, Framer Motion animations
- **Accessibility** — ARIA labels, keyboard navigation, semantic HTML, focus states

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State | Zustand |
| Data Fetching | TanStack React Query |
| Database | SQLite via Prisma |
| Testing | Vitest |
| Deployment | Vercel |

---

## Project Structure

```
├── app/
│   ├── api/
│   │   └── configurations/
│   │       ├── route.ts              # POST /api/configurations
│   │       └── [id]/route.ts         # GET /api/configurations/[id]
│   ├── builder/
│   │   └── page.tsx                  # Main builder UI
│   ├── configuration/
│   │   └── [id]/page.tsx             # Saved build detail view
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                      # Home page
│
├── components/
│   ├── builder/
│   │   ├── EquipmentCard.tsx         # Individual equipment card
│   │   ├── EquipmentSection.tsx      # Searchable equipment grid
│   │   └── SummaryPanel.tsx          # Sticky build summary + save
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Providers.tsx             # React Query provider
│   └── stats/
│       ├── StatBar.tsx               # Animated stat bar
│       └── StatsPanel.tsx            # Full stats display
│
├── data/
│   ├── blades.json                   # 12 professional blades
│   └── rubbers.json                  # 18 professional rubbers
│
├── lib/
│   ├── calculations/
│   │   ├── calculateStats.ts         # Weighted stat formula
│   │   ├── calculateWeight.ts        # Weight breakdown
│   │   └── calculateBalance.ts       # Balance analysis
│   ├── database/
│   │   └── prisma.ts                 # Prisma client singleton
│   ├── store/
│   │   └── builderStore.ts           # Zustand store
│   ├── types/
│   │   └── index.ts                  # All TypeScript interfaces
│   ├── utils/
│   │   └── generateSlug.ts           # Unique slug generator
│   └── validation/
│       ├── compatibilityRules.ts     # 5 compatibility rules
│       └── validateConfiguration.ts  # Validation runner
│
├── prisma/
│   └── schema.prisma                 # Configuration model
│
└── tests/
    ├── calculations.test.ts
    ├── validation.test.ts
    ├── api.test.ts
    └── setup.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/custom-pro-kit-configurator.git
cd custom-pro-kit-configurator

# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Initialize database
npx prisma migrate dev --name init

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production (includes prisma generate)
npm run start      # Start production server
npm run test       # Run unit tests
npm run lint       # Run ESLint
```

---

## Performance Calculation

Stats are calculated using a weighted composite formula:

```ts
finalSpeed   = blade.speed   * 0.4 + forehand.speed   * 0.3 + backhand.speed   * 0.3
finalSpin    = blade.spin    * 0.4 + forehand.spin    * 0.3 + backhand.spin    * 0.3
finalControl = blade.control * 0.4 + forehand.control * 0.3 + backhand.control * 0.3
totalWeight  = blade.weight + forehand.weight + backhand.weight + 4 (assembly)
```

---

## Validation Rules

| Rule | Code | Description |
|---|---|---|
| Color | `FOREHAND_MUST_BE_RED` | Forehand rubber must be red (ITTF) |
| Color | `BACKHAND_MUST_BE_BLACK` | Backhand rubber must be black (ITTF) |
| Duplicate | `DUPLICATE_RUBBER` | FH and BH rubbers must be different products |
| Compatibility | `BLADE_RUBBER_INCOMPATIBLE` | Rubber type must match blade type |
| Defensive | `OFFENSIVE_RUBBER_ON_DEFENSIVE_BLADE` | Offensive inverted rubbers not recommended on defensive blades |
| Carbon | `LONG_PIPS_ON_CARBON_BLADE` | Long-pip rubbers not recommended on carbon blades |

---

## API Reference

### `POST /api/configurations`

Save a new build.

**Request body:**
```json
{
  "name": "My Pro Build",
  "bladeId": "blade-001",
  "forehandRubberId": "rubber-001",
  "backhandRubberId": "rubber-002",
  "speed": 90.5,
  "spin": 93.2,
  "control": 74.1,
  "totalWeight": 172,
  "balance": "balanced"
}
```

**Response `201`:**
```json
{
  "data": {
    "id": "...",
    "slug": "abc12345",
    "name": "My Pro Build",
    ...
  }
}
```

---

### `GET /api/configurations/[slug]`

Retrieve a saved build by slug.

**Response `200`:**
```json
{
  "data": {
    "id": "...",
    "slug": "abc12345",
    "bladeId": "blade-001",
    ...
  }
}
```

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variable: `DATABASE_URL=file:./dev.db`
4. Deploy

> **Note:** For production with persistent data, replace SQLite with a hosted PostgreSQL database (e.g., Supabase, Neon, PlanetScale) and update `DATABASE_URL` and `prisma/schema.prisma` provider accordingly.

---

## Screenshots

| Screen | Description |
|---|---|
| Home | Hero section with CTA and feature highlights |
| Builder | 3-column layout: blades, rubbers, sticky summary |
| Stats | Animated stat bars updating in real time |
| Validation | Red error panel with specific rule messages |
| Save Flow | Name input → save → share link generation |
| Detail View | Full build breakdown with equipment descriptions |

---

## Testing

```bash
npm run test
```

Test coverage:
- `calculations.test.ts` — Weighted stat formula, weight breakdown, balance analysis
- `validation.test.ts` — All 5 compatibility rules, edge cases, null inputs
- `api.test.ts` — Slug generation, payload validation, Prisma mock integration

---

## License

MIT
