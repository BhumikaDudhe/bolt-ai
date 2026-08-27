# BOLT — AI Code Learning Mentor

BOLT is a coding-mentor web app: a Next.js (App Router) frontend with a procedural,
animated 3D robot (Three.js + React Three Fiber), backed by a small Express API.

## Folder structure

```text
bolt/
├── app/
│   ├── page.js              # Landing page
│   ├── dashboard/page.js
│   ├── learn/page.js
│   ├── problems/page.js
│   ├── roadmap/page.js
│   ├── progress/page.js
│   ├── history/page.js
│   ├── profile/page.js
│   ├── settings/page.js
│   ├── layout.js
│   └── globals.css
├── components/
│   ├── Robot/                # BoltRobot.jsx, RobotScene.jsx, animations.js, expressions.js
│   ├── Navbar/
│   ├── Sidebar/
│   ├── ThemeToggle/
│   ├── cards/                # ProgressBar, TopicCard, FeatureCard, DashboardCard
│   └── AppShell.jsx
├── context/
│   └── ThemeContext.jsx      # light/dark theme provider (CSS variable driven)
├── lib/
│   └── api.js                # fetch helpers for the Express API
├── server/
│   └── index.js               # Express backend (port 4000)
└── public/assets/             # drop bolt-robot.glb here later (see below)
```

## Running it

Requires Node 18+.

```bash
npm install
npm run dev
```

This starts both processes together:

- Frontend (Next.js): http://localhost:3000
- Backend (Express): http://localhost:4000

Individual scripts are also available: `npm run dev:web` and `npm run dev:api`.

## API routes

| Route              | Description                          |
|---------------------|---------------------------------------|
| `GET /api/health`   | Health check                          |
| `GET /api/dashboard`| Dashboard greeting, goal, recommendations |
| `GET /api/learn`    | DSA topic list with progress          |
| `GET /api/progress` | Monthly progress chart data           |
| `GET /api/problems` | Practice problem list                 |

The frontend calls these through `lib/api.js`. Dashboard, Learn, Problems and
Progress pages fetch live data on mount and fall back to bundled sample data
if the API isn't reachable (with a small inline notice on the dashboard).

## The BOLT robot

`components/Robot` is a self-contained, reusable 3D character:

```jsx
<Robot animation="idle" />   // breathing, blinking, subtle head drift — used everywhere
<Robot animation="wave" />   // landing page greeting, with an optional speech bubble
<Robot animation="happy" />  // dashboard: gentle bounce + arm lift
<Robot animation="mentor" /> // learn page: encouraging head nod
```

It's built from primitive Three.js meshes (rounded boxes, capsules, spheres) rather
than a static image, so the head, arms, and eyes are individually animated each
frame via `useFrame`. Colors come from `expressions.js`, which defines a light and
a dark palette for the *same* character — the geometry never changes between themes.

### Swapping in a real GLB model later

Everything the app needs from the robot funnels through `<Robot animation="..." />`
(`components/Robot/index.jsx`) and `BoltRobot.jsx`. To use a real model:

1. Drop your file at `public/assets/bolt-robot.glb`.
2. In `BoltRobot.jsx`, load it with `useGLTF('/assets/bolt-robot.glb')` and render
   `<primitive object={scene} />` in place of the procedural groups, keeping the
   same `head`, `armL`, `armR`, `eyeL`, `eyeR` refs (named bones/nodes in your rig)
   so the existing `useFrame` animation logic keeps working unchanged.

No other component needs to change.

## Theming

Light and dark mode are driven entirely by CSS variables defined in
`app/globals.css` under `:root` and `[data-theme='dark']`, toggled by
`context/ThemeContext.jsx` (persisted to `localStorage`). There is only one
application — every page reads the same variables.

## Notes

- Built with JavaScript (no TypeScript), Next.js App Router, and CSS Modules.
- Icons: `lucide-react`.
- The Three.js canvas uses `dpr={[1, 1.5]}` and only re-renders robot internals
  per frame — the surrounding React tree does not re-render on animation ticks.
