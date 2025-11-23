# Architecture: Gorilla-Themed Interactive Web Application

**Session ID**: gorilla-themed
**Phase**: Architect
**Date**: 2025-11-23
**Architect Version**: Context Foundry Architect v1.0

---

## Executive Summary

This architecture designs a browser-based interactive gorilla-themed application with three implementation tiers: **MVP (Minimal Viable Product)**, **Enhanced**, and **Full-Featured**. Given the minimal initial requirements, this design prioritizes rapid iteration, theme consistency, and deployment readiness while applying proven patterns from past builds.

**Recommended Starting Point**: **Tier 1 (MVP)** - A simple, engaging gorilla-themed interactive experience deployable within 2-4 hours.

---

## System Overview

A browser-based single-page application (SPA) featuring gorilla-themed interactive elements. The application will:

- Provide an engaging, playful user experience with gorilla/jungle aesthetics
- Work seamlessly in modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
- Deploy easily to GitHub Pages with zero backend infrastructure
- Support mobile and desktop devices with responsive design
- Include sound effects and animations for immersive experience

**Core Philosophy**: Start simple, deploy early, iterate based on user feedback.

---

## Technology Stack

### Frontend Framework
- **HTML5** - Semantic markup, accessibility support
- **CSS3** - Custom properties (variables), Grid/Flexbox layouts, animations
- **Vanilla JavaScript (ES6+)** - Modules, async/await, modern APIs
  - **Rationale**: Zero dependencies, fast load times, complete control, easy to understand

### Development Environment
- **Vite 5.x** - Modern dev server, HMR (Hot Module Replacement), optimized builds
  - **CRITICAL**: Prevents CORS issues with ES6 modules (Applied Pattern: `cors-es6-modules`)
  - Configuration: Auto-open browser, port 3000, optimized asset handling

### Graphics & Animation
- **Canvas API** - For dynamic gorilla animations, particle effects
- **CSS Animations** - For UI transitions, hover effects
- **SVG** - For scalable icons, vector gorilla illustrations

### Audio
- **Web Audio API** - For sound effects (gorilla sounds, jungle ambience)
- **HTML5 Audio** - For background music (optional)

### Testing
- **Vitest** - Unit tests for game logic, state management
- **Playwright** - E2E tests for user interactions
- **Coverage Target**: 75% for critical logic, 100% for core features

### Deployment
- **GitHub Pages** - Static site hosting (free, fast, CDN)
- **GitHub Actions** - Automated testing and deployment (CI/CD)

---

## Architecture

### Application Structure (Client-Side MVC Pattern)

```
┌─────────────────────────────────────────────────┐
│              Browser (Client)                   │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │          UI Layer (View)                 │  │
│  │  - HTML Templates                        │  │
│  │  - CSS Styling (Gorilla Theme)           │  │
│  │  - Event Listeners                       │  │
│  └──────────────────┬───────────────────────┘  │
│                     │                           │
│  ┌──────────────────▼───────────────────────┐  │
│  │      Application Layer (Controller)      │  │
│  │  - GameController.js                     │  │
│  │  - UIController.js                       │  │
│  │  - AudioController.js                    │  │
│  └──────────────────┬───────────────────────┘  │
│                     │                           │
│  ┌──────────────────▼───────────────────────┐  │
│  │       Logic Layer (Model)                │  │
│  │  - GorillaState.js (State Management)    │  │
│  │  - Animation.js (Canvas rendering)       │  │
│  │  - Utils.js (Helper functions)           │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Data Flow
1. **User Interaction** → UI Layer captures events (click, keypress, touch)
2. **Event Processing** → Controller updates game state via Model layer
3. **State Update** → Model notifies Controller of changes
4. **View Rendering** → Controller updates UI Layer (DOM + Canvas)
5. **Animation Loop** → requestAnimationFrame drives continuous rendering

---

## File Structure

```
gorilla-themed/
├── index.html                    # Entry point (Vite requirement: ROOT level)
├── package.json                  # Dependencies, scripts
├── vite.config.js                # Vite configuration (dev server, build)
├── .gitignore                    # Git ignore rules
├── README.md                     # Documentation
├── .env.example                  # Environment variable template (if needed)
│
├── src/                          # Source code (ES6 modules)
│   ├── main.js                   # App initialization, entry point
│   ├── styles/
│   │   ├── main.css              # Global styles, CSS reset
│   │   ├── theme.css             # Gorilla theme (colors, fonts)
│   │   └── animations.css        # Animation keyframes
│   │
│   ├── controllers/
│   │   ├── GameController.js     # Main game loop, state coordination
│   │   ├── UIController.js       # DOM manipulation, UI updates
│   │   └── AudioController.js    # Sound effects, music management
│   │
│   ├── models/
│   │   ├── GorillaState.js       # Central state management (reactive)
│   │   ├── Animation.js          # Canvas animation logic
│   │   └── Config.js             # Game configuration constants
│   │
│   ├── utils/
│   │   ├── logger.js             # Console logging utility
│   │   ├── math.js               # Math helpers (vectors, random)
│   │   └── dom.js                # DOM helper functions
│   │
│   └── components/               # Reusable UI components
│       ├── GorillaSprite.js      # Gorilla character renderer
│       ├── JungleBackground.js   # Background scenery
│       └── ScoreBoard.js         # Score/stats display (if applicable)
│
├── public/                       # Static assets (served as-is by Vite)
│   ├── assets/
│   │   ├── images/
│   │   │   ├── gorilla-idle.png  # Gorilla sprite (idle state)
│   │   │   ├── gorilla-jump.png  # Gorilla sprite (jumping)
│   │   │   ├── jungle-bg.webp    # Background image (optimized)
│   │   │   └── favicon.ico       # Browser tab icon
│   │   │
│   │   ├── sounds/
│   │   │   ├── gorilla-roar.mp3  # Sound effect
│   │   │   ├── jungle-ambience.mp3
│   │   │   └── click.wav         # UI interaction sound
│   │   │
│   │   └── fonts/                # Custom fonts (if needed)
│   │       └── gorilla-theme.woff2
│   │
│   └── README.md                 # Asset attribution, licensing info
│
└── tests/                        # Test files
    ├── unit/
    │   ├── GorillaState.test.js  # State management tests
    │   └── Utils.test.js         # Utility function tests
    │
    └── e2e/
        └── app.spec.js           # Playwright end-to-end tests
```

**Key Design Decisions**:
- ✅ `index.html` in **ROOT** (not `public/`) - Vite requirement (Applied Pattern: `validate-framework-specific-pr`)
- ✅ `public/` for static assets - Served directly without processing
- ✅ `src/` for source code - Vite processes ES6 modules here
- ✅ Modular architecture - Easy to test, maintain, extend

---

## Module Specifications

### Module: main.js (Application Entry Point)
**Responsibility**: Initialize app, coordinate controllers, start animation loop
**Key Files**: `src/main.js`
**Dependencies**: GameController, UIController, AudioController, Config

**Core Functions**:
- `init()` - Set up DOM, load assets, initialize controllers
- `start()` - Begin game loop, enable user interactions
- `handleError()` - Global error handling, user-friendly messages

**Initialization Sequence**:
```javascript
// 1. Wait for DOM ready
// 2. Load configuration
// 3. Initialize UI Controller (render initial view)
// 4. Initialize Audio Controller (preload sounds)
// 5. Initialize Game Controller (set up state, event listeners)
// 6. Start animation loop (requestAnimationFrame)
```

---

### Module: GameController.js
**Responsibility**: Orchestrate game logic, manage state updates, coordinate animations
**Key Files**: `src/controllers/GameController.js`
**Dependencies**: GorillaState, Animation, UIController, AudioController

**Core Functions**:
- `init()` - Set up initial game state, event listeners
- `update(deltaTime)` - Update game state each frame (position, animations)
- `handleClick(event)` - Process user clicks (gorilla interactions)
- `reset()` - Reset game state to initial conditions

**Pattern Applied**: **Event-Driven Architecture**
- Subscribe to user events (click, keypress)
- Emit state change events to UI Controller
- Decouple logic from rendering

---

### Module: UIController.js
**Responsibility**: Update DOM elements, render UI, handle responsive layout
**Key Files**: `src/controllers/UIController.js`
**Dependencies**: DOM utils

**Core Functions**:
- `render(state)` - Update UI based on current game state
- `showMessage(text, type)` - Display notifications (success, error, info)
- `updateScore(score)` - Update score display (if applicable)
- `toggleMute()` - Toggle audio on/off

**Design Pattern**: **Observer Pattern**
- Listen for state changes from GorillaState
- Update UI reactively (no manual refresh calls)

---

### Module: AudioController.js
**Responsibility**: Manage sound effects, background music, audio state
**Key Files**: `src/controllers/AudioController.js`
**Dependencies**: Web Audio API, Config

**Core Functions**:
- `preload()` - Load all audio files into memory
- `play(soundName)` - Play sound effect (gorilla roar, click, etc.)
- `playBackgroundMusic(loop)` - Start jungle ambience (optional)
- `mute()` / `unmute()` - Toggle all audio
- `setVolume(level)` - Adjust master volume (0.0 - 1.0)

**Performance Optimization**:
- Preload all sounds on init (avoid load lag during gameplay)
- Use audio sprite for multiple short sounds (reduce HTTP requests)
- Lazy load background music (only if user enables it)

---

### Module: GorillaState.js (State Management)
**Responsibility**: Central state store, reactive updates, state persistence (optional)
**Key Files**: `src/models/GorillaState.js`
**Dependencies**: None (pure state management)

**State Properties**:
```javascript
{
  gorilla: {
    x: 0,               // Position X (canvas coordinates)
    y: 0,               // Position Y
    state: 'idle',      // Animation state: 'idle', 'jumping', 'celebrating'
    energy: 100         // Energy level (0-100)
  },
  ui: {
    score: 0,           // Current score (if game mechanics)
    muted: false,       // Audio muted state
    message: null       // Current UI message
  },
  game: {
    isRunning: false,   // Game loop active
    isPaused: false,    // Pause state
    level: 1            // Current level (if progression)
  }
}
```

**Pattern Applied**: **Reactive State Management**
- Emit events on state changes
- Controllers subscribe to state updates
- Centralized state prevents sync issues

**Persistence (Optional - Enhanced Tier)**:
- Use `localStorage` to save high scores, preferences
- Auto-save on state change (debounced)
- Load saved state on app init

---

### Module: Animation.js
**Responsibility**: Canvas rendering, sprite animations, particle effects
**Key Files**: `src/models/Animation.js`
**Dependencies**: GorillaState, Canvas API

**Core Functions**:
- `init(canvas)` - Set up canvas context, dimensions
- `render(state, deltaTime)` - Draw current frame (gorilla, background, effects)
- `drawGorilla(x, y, state)` - Render gorilla sprite with current animation
- `drawBackground()` - Render jungle scenery
- `createParticles(x, y, count)` - Generate visual effects (leaves, dust)

**Animation System**:
- Sprite sheets for gorilla animations (idle, jump, celebrate)
- Frame-based animation with configurable FPS
- Smooth transitions between animation states
- Particle system for visual feedback

**Performance Optimization**:
- Off-screen canvas for background (render once, reuse)
- RequestAnimationFrame for 60 FPS (throttle if needed)
- Limit particle count (max 50 concurrent)

---

## Data Models

### Configuration Object (Config.js)
```javascript
export const CONFIG = {
  CANVAS: {
    WIDTH: 1200,
    HEIGHT: 800,
    SCALE: window.devicePixelRatio || 1  // HiDPI support
  },

  GORILLA: {
    START_X: 600,
    START_Y: 400,
    SPRITE_WIDTH: 128,
    SPRITE_HEIGHT: 128,
    ANIMATION_FPS: 12,
    JUMP_HEIGHT: 200,
    JUMP_DURATION: 800  // ms
  },

  THEME: {
    PRIMARY_COLOR: '#8B4513',      // Saddle brown
    SECONDARY_COLOR: '#556B2F',    // Dark olive green
    ACCENT_COLOR: '#2F4F4F',       // Dark slate gray
    FONT_FAMILY: 'Comic Sans MS, cursive'
  },

  AUDIO: {
    DEFAULT_VOLUME: 0.7,
    SOUNDS: {
      ROAR: '/assets/sounds/gorilla-roar.mp3',
      CLICK: '/assets/sounds/click.wav',
      AMBIENCE: '/assets/sounds/jungle-ambience.mp3'
    }
  }
};
```

### Event Types (Custom Events)
```javascript
// State change events
export const EVENTS = {
  STATE_CHANGED: 'state:changed',
  GORILLA_MOVED: 'gorilla:moved',
  GORILLA_JUMPED: 'gorilla:jumped',
  SCORE_UPDATED: 'score:updated',
  GAME_STARTED: 'game:started',
  GAME_PAUSED: 'game:paused',
  AUDIO_TOGGLED: 'audio:toggled'
};
```

---

## Applied Patterns & Preventive Measures

### ✅ Pattern: cors-es6-modules (ID: cors-es6-modules)
**Applied**: Vite dev server configured from start
**Prevention**: CORS errors when loading ES6 modules
**Implementation**:
- `vite.config.js` includes dev server config
- `npm run dev` script auto-opens browser
- README clearly states: "Run `npm run dev`, do NOT open index.html directly"

**Vite Config**:
```javascript
// vite.config.js
export default {
  server: {
    port: 3000,
    open: true,  // Auto-open browser
    cors: true
  }
}
```

---

### ✅ Pattern: validate-framework-specific-pr (ID: validate-framework-specific-pr)
**Applied**: index.html in ROOT, not public/
**Prevention**: 404 errors, Vite build failures
**Validation Checklist**:
- ✅ index.html location: `./index.html` (ROOT)
- ✅ Script tag: `<script type="module" src="/src/main.js"></script>`
- ✅ Static assets: `public/` directory
- ✅ Framework: Vite (verified via package.json)

---

### ⚠️ Risk: Scope Creep (HIGH severity, HIGH probability)
**Mitigation Applied**: Tiered architecture (MVP → Enhanced → Full)
**Prevention**:
- Define clear MVP boundaries (see Implementation Tiers below)
- Iteration checkpoints after each tier
- User feedback gates before adding features
- "Feature freeze" flag in Config.js (block new features after MVP)

---

### ⚠️ Risk: Asset Licensing Issues (MEDIUM severity, MEDIUM probability)
**Mitigation Applied**: Asset attribution system
**Prevention**:
- `public/assets/README.md` documents all asset sources
- Only use royalty-free resources (Unsplash, Pexels, Freesound)
- Verify licenses before inclusion (Creative Commons, Public Domain)
- Code comments link to asset sources
- Automated license checker (optional: license-checker npm package)

**Recommended Asset Sources**:
- **Images**: Unsplash (gorilla photos), Pexels, Pixabay
- **Sounds**: Freesound.org (CC licenses), Zapsplat (free tier)
- **Icons**: Font Awesome (gorilla icon), Noun Project (royalty-free)
- **Fonts**: Google Fonts (open source)

---

### ⚠️ Risk: Mobile Responsiveness (MEDIUM severity, MEDIUM probability)
**Mitigation Applied**: Mobile-first CSS, responsive canvas
**Prevention**:
- CSS uses relative units (rem, %, vw/vh)
- Canvas resizes dynamically (window.resize event)
- Touch event support (touchstart, touchmove)
- Breakpoints for mobile (< 768px), tablet (768-1024px), desktop (> 1024px)
- Testing on real devices (Chrome DevTools device emulation)

**Responsive Canvas Strategy**:
```javascript
function resizeCanvas() {
  const container = canvas.parentElement;
  const scale = Math.min(
    container.clientWidth / CONFIG.CANVAS.WIDTH,
    container.clientHeight / CONFIG.CANVAS.HEIGHT
  );
  canvas.style.width = `${CONFIG.CANVAS.WIDTH * scale}px`;
  canvas.style.height = `${CONFIG.CANVAS.HEIGHT * scale}px`;
}
window.addEventListener('resize', resizeCanvas);
```

---

## Implementation Tiers (Progressive Enhancement)

### 🎯 Tier 1: MVP (Minimal Viable Product) - 2-4 hours
**Goal**: Deploy a simple, working gorilla-themed interactive experience

**Features**:
- Static gorilla sprite on canvas (idle animation)
- Click gorilla → plays roar sound + jump animation
- Jungle-themed background (CSS or static image)
- Mute/unmute button
- Responsive layout (mobile + desktop)
- Deployed to GitHub Pages

**Deliverables**:
- Functional Vite project structure
- Basic gorilla interaction (click → animation)
- Sound effects working
- Accessible via public URL (GitHub Pages)
- README with setup instructions

**Success Criteria**:
- App loads in < 2 seconds
- Gorilla animates smoothly (60 FPS)
- Sound plays on click (if unmuted)
- Works on mobile Safari, Chrome, Firefox

---

### 🚀 Tier 2: Enhanced - 4-8 hours
**Goal**: Add engaging gameplay mechanics, polish UX

**Additional Features**:
- Score system (points for clicks, combos)
- Multiple gorilla animations (idle, jump, celebrate, angry)
- Particle effects (leaves, bananas, confetti)
- Background music (jungle ambience with loop)
- High score persistence (localStorage)
- Settings panel (volume control, animation speed)
- Easter eggs (hidden gorilla facts, special animations)

**Deliverables**:
- Polished animations with state transitions
- Game mechanics (score, combos, levels)
- Persistent user data (high scores)
- Enhanced audio (music + multiple SFX)

**Success Criteria**:
- Engaging for 5+ minutes of interaction
- High scores save/load correctly
- No performance issues on mid-tier mobile devices

---

### 🌟 Tier 3: Full-Featured - 8-16 hours
**Goal**: Rich interactive experience, shareable content

**Additional Features**:
- Mini-games (whack-a-mole style, rhythm game)
- Unlockable gorilla skins/outfits
- Achievement system (badges, milestones)
- Share score to social media (Twitter, Facebook)
- Leaderboard (client-side only, no backend)
- Accessibility features (keyboard navigation, screen reader support)
- Progressive Web App (PWA) - installable on mobile

**Deliverables**:
- Multiple game modes
- Social sharing functionality
- PWA manifest + service worker
- Full accessibility compliance (WCAG 2.1 AA)

**Success Criteria**:
- Passes Lighthouse audit (90+ performance, accessibility, SEO)
- Installable as PWA on iOS/Android
- Keyboard-navigable (no mouse required)

---

## Visual Theme Specification

### Color Palette
```css
:root {
  /* Primary Colors */
  --gorilla-brown: #8B4513;        /* Saddle brown */
  --jungle-green: #556B2F;         /* Dark olive green */
  --dark-slate: #2F4F4F;           /* Dark slate gray */

  /* Accent Colors */
  --banana-yellow: #FFD700;        /* Gold */
  --leaf-green: #3CB371;           /* Medium sea green */
  --sky-blue: #87CEEB;             /* Sky blue (background) */

  /* UI Colors */
  --text-dark: #2C1810;            /* Almost black */
  --text-light: #F5F5DC;           /* Beige */
  --error-red: #DC143C;            /* Crimson */
  --success-green: #32CD32;        /* Lime green */
}
```

### Typography
```css
/* Primary Font: Playful, readable */
--font-primary: 'Baloo 2', 'Comic Sans MS', cursive;
/* Monospace for scores, timers */
--font-mono: 'Courier New', monospace;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.25rem;    /* 20px */
--text-xl: 1.5rem;     /* 24px */
--text-2xl: 2rem;      /* 32px */
--text-3xl: 3rem;      /* 48px */
```

### Animation Principles
- **Smooth transitions**: 300ms cubic-bezier easing
- **Bounce effects**: Gorilla jumps use bounce easing
- **Particle animations**: 1-2 second lifespan, fade out
- **Idle animation**: Subtle breathing effect (2s loop)

---

## Testing Requirements

### Unit Tests (Vitest)

**File**: `tests/unit/GorillaState.test.js`
```javascript
// Test state initialization
// Test state updates (gorilla position, score)
// Test event emission on state changes
// Test persistence (localStorage save/load)
```

**File**: `tests/unit/Utils.test.js`
```javascript
// Test math helpers (vector calculations, random ranges)
// Test DOM helpers (element creation, event binding)
// Test logger utility (log levels, formatting)
```

**Coverage Target**: 75% overall, 100% for GorillaState

**How to run**:
```bash
npm run test           # Run all tests
npm run test:coverage  # Generate coverage report
```

**Success criteria**:
- All tests pass
- Coverage meets targets
- No console errors

---

### Integration Tests (Component Interaction)

**Test Scenarios**:
1. **Controller Communication**: GameController updates GorillaState → UIController reflects changes
2. **Audio Integration**: User clicks gorilla → AudioController plays sound
3. **Animation Sync**: State changes trigger correct Animation.js rendering

**How to test**:
- Manual testing during development
- Vitest integration test suite (optional for Tier 2)

**Success criteria**:
- Controllers communicate without errors
- UI updates match state changes
- Audio plays at correct times

---

### E2E Tests (Playwright)

**File**: `tests/e2e/app.spec.js`

**Test Cases**:
```javascript
test('App loads and displays gorilla', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.locator('canvas')).toBeVisible();
  // Verify canvas renders gorilla sprite
});

test('Clicking gorilla plays animation', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.locator('canvas').click({ position: { x: 600, y: 400 } });
  // Verify animation state changes
  // Verify sound plays (if unmuted)
});

test('Mute button toggles audio', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.locator('[data-testid="mute-button"]').click();
  // Verify audio context suspended
  await page.locator('canvas').click();
  // Verify no sound plays
});

test('App is responsive on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });  // iPhone SE
  await page.goto('http://localhost:3000');
  await expect(page.locator('canvas')).toBeVisible();
  // Verify layout adapts
});
```

**How to run**:
```bash
npm run test:e2e              # Run E2E tests (headless)
npm run test:e2e:ui           # Run with Playwright UI
npx playwright test --debug   # Debug mode
```

**Success criteria**:
- All E2E tests pass
- No console errors
- App functional on desktop + mobile viewports

---

### Manual Testing Checklist

**Visual QA**:
- [ ] Gorilla sprite renders correctly (no distortion)
- [ ] Background displays jungle theme
- [ ] Colors match theme palette
- [ ] Animations are smooth (no stuttering)
- [ ] UI elements are readable (sufficient contrast)

**Functionality**:
- [ ] Click gorilla → animation plays
- [ ] Sound effects work (if unmuted)
- [ ] Mute button toggles audio state
- [ ] Score updates (if applicable - Tier 2+)
- [ ] High scores persist across sessions (Tier 2+)

**Browser Testing** (cross-browser compatibility):
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

**Accessibility**:
- [ ] Tab navigation works (keyboard only)
- [ ] Focus indicators visible
- [ ] Screen reader announces UI changes
- [ ] Alt text on images (if any)
- [ ] Color contrast meets WCAG AA standards

**Performance**:
- [ ] Page load < 2 seconds (3G network)
- [ ] Canvas FPS stays at 60 (no drops)
- [ ] Memory usage stable (no leaks)
- [ ] CPU usage reasonable (< 30% on low-end devices)

---

## GitHub Deployment Strategy

### Repository Setup
```bash
# Initialize Git repository
git init
git add .
git commit -m "Initial commit: Gorilla-themed app MVP

🦍 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>"

# Create GitHub repository (requires 'repo' scope - may need auth refresh)
gh repo create gorilla-themed --public --source=. --remote=origin
git push -u origin main
```

### GitHub Pages Deployment

**Option 1: Manual Deployment** (Tier 1 MVP)
```bash
# Build for production
npm run build

# Deploy dist/ folder to gh-pages branch
npx gh-pages -d dist
```

**Option 2: Automated CI/CD** (Tier 2+ recommended)

**File**: `.github/workflows/deploy.yml`
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test        # Run tests before deploy
      - run: npm run build       # Build production bundle
      - uses: actions/upload-pages-artifact@v2
        with:
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v2
        id: deployment
```

**GitHub Pages Configuration**:
1. Go to repository Settings → Pages
2. Source: GitHub Actions
3. Custom domain (optional): `gorilla.yourdomain.com`

**Deployment URL**: `https://<username>.github.io/gorilla-themed/`

**Success Criteria**:
- Site accessible via public URL
- All assets load correctly (no 404s)
- HTTPS enabled by default
- Updates deploy automatically on `git push`

---

## Implementation Steps (Builder Phase)

### Step 1: Project Initialization (30 minutes)
1. Create project directory: `mkdir gorilla-themed && cd gorilla-themed`
2. Initialize Vite project: `npm create vite@latest . -- --template vanilla`
3. Install dependencies: `npm install`
4. Configure Vite: Create `vite.config.js` (auto-open, port 3000)
5. Verify dev server: `npm run dev` → Browser opens at `localhost:3000`

### Step 2: Project Structure Setup (30 minutes)
1. Create directory structure (src/, public/, tests/)
2. Move/create files according to File Structure section
3. Set up CSS architecture (main.css, theme.css, animations.css)
4. Create placeholder README.md
5. Initialize Git: `git init`, create `.gitignore`

### Step 3: Theme Implementation (1 hour)
1. Define CSS variables (theme.css) - colors, fonts
2. Create base HTML structure (index.html)
3. Implement responsive layout (mobile-first CSS)
4. Add gorilla-themed styling (colors, backgrounds)
5. Test responsiveness (Chrome DevTools device emulation)

### Step 4: Core Application Logic (2 hours)
1. Implement GorillaState.js (state management)
2. Create GameController.js (initialization, game loop)
3. Build UIController.js (DOM updates)
4. Develop Animation.js (canvas rendering)
5. Wire up main.js (entry point)

### Step 5: Asset Integration (1 hour)
1. Source gorilla images (Unsplash, optimize to WebP)
2. Download sound effects (Freesound.org, convert to MP3)
3. Document asset licenses (public/assets/README.md)
4. Implement AudioController.js (sound playback)
5. Test audio on desktop + mobile

### Step 6: Testing & Debugging (1-2 hours)
1. Set up Vitest: `npm install -D vitest`
2. Write unit tests (GorillaState, Utils)
3. Set up Playwright: `npm install -D @playwright/test`
4. Write E2E tests (basic user flows)
5. Run full test suite: `npm run test && npm run test:e2e`
6. Fix any failures

### Step 7: Deployment (30 minutes)
1. Build production bundle: `npm run build`
2. Test production build locally: `npx vite preview`
3. Create GitHub repository: `gh repo create`
4. Push code: `git push -u origin main`
5. Configure GitHub Pages (Settings → Pages)
6. Verify deployment: Visit `https://<username>.github.io/gorilla-themed/`

### Step 8: Documentation & Polish (30 minutes)
1. Write comprehensive README.md (setup, usage, features)
2. Create .env.example (if needed)
3. Add code comments (JSDoc for public functions)
4. Run Lighthouse audit (aim for 90+ scores)
5. Fix any accessibility issues flagged

**Total Estimated Time (MVP)**: 6-8 hours (including breaks, debugging)

---

## Success Criteria

### MVP (Tier 1) Complete When:
✅ Application loads in browser without errors
✅ Gorilla sprite visible and animates on interaction
✅ Sound effects play when clicked (if unmuted)
✅ Mute/unmute button functional
✅ Responsive layout works on mobile (< 768px) and desktop
✅ Deployed to GitHub Pages with public URL
✅ README includes setup instructions
✅ All manual testing checklist items pass
✅ No console errors in browser DevTools

### Enhanced (Tier 2) Complete When:
✅ All MVP criteria met
✅ Score system implemented and functional
✅ Multiple gorilla animations (idle, jump, celebrate)
✅ High scores persist across browser sessions (localStorage)
✅ Background music plays (optional, user-controlled)
✅ Particle effects enhance visual feedback
✅ Settings panel allows volume/animation customization
✅ Unit test coverage ≥ 75%
✅ E2E tests pass (Playwright)

### Full-Featured (Tier 3) Complete When:
✅ All Tier 2 criteria met
✅ Mini-games implemented and playable
✅ Achievement system tracks player milestones
✅ Social sharing functional (Twitter, Facebook)
✅ PWA installable on mobile devices
✅ Lighthouse scores: Performance 90+, Accessibility 90+, SEO 90+
✅ Keyboard navigation complete (no mouse required)
✅ WCAG 2.1 AA compliance verified

---

## Risk Mitigation Summary

| Risk | Severity | Mitigation | Status |
|------|----------|------------|--------|
| Scope creep | HIGH | Tiered architecture, clear MVP boundaries | ✅ Mitigated |
| CORS issues | HIGH | Vite dev server from start | ✅ Prevented |
| Asset licensing | MEDIUM | Royalty-free sources, attribution docs | ✅ Mitigated |
| Mobile responsiveness | MEDIUM | Mobile-first CSS, responsive canvas | ✅ Mitigated |
| Performance (graphics) | MEDIUM | Optimized assets (WebP), lazy loading, particle limits | ✅ Mitigated |
| Browser compatibility | LOW | Target modern browsers, test on all major | ✅ Mitigated |
| GitHub deployment | LOW | Automated CI/CD, pre-deployment testing | ✅ Mitigated |

---

## Next Phase: Builder

**Handoff to Builder**:
- Read this architecture.md in full
- Follow Implementation Steps sequentially
- Refer to Module Specifications for implementation details
- Apply testing requirements throughout development
- Deploy MVP (Tier 1) before considering enhancements

**Builder Deliverables**:
- Functional application matching architecture specs
- Passing test suite (unit + E2E)
- Deployed to GitHub Pages
- Documentation (README, code comments)
- test-report.md documenting all test results

**Architect Availability**:
- If Builder encounters architectural ambiguities, Architect can clarify
- If tests fail, Architect can create architecture-fix.md

---

**Architecture Complete** ✅
**Ready for Builder Phase** 🚀
**Estimated MVP Delivery**: 2-4 hours from Builder start
