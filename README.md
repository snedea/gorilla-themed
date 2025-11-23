# 🦍 Gorilla Adventure

A playful, interactive gorilla-themed web experience built with vanilla JavaScript and Canvas API.

![Gorilla Adventure](https://img.shields.io/badge/status-active-success)
![Vite](https://img.shields.io/badge/vite-%5E5.0.0-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- 🎨 **Interactive Canvas Animation** - Click the gorilla to see him jump!
- 🔊 **Sound Effects** - Gorilla roar and click sounds
- 🎯 **Responsive Design** - Works on mobile and desktop
- 🌈 **Jungle Theme** - Beautiful gorilla and jungle-themed visuals
- ⚡ **Fast Performance** - 60 FPS smooth animations
- 🚀 **Zero Dependencies** - Pure vanilla JavaScript

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/gorilla-themed.git
cd gorilla-themed

# Install dependencies
npm install

# Start development server
npm run dev
```

**⚠️ IMPORTANT**: Always run `npm run dev` to start the development server. **DO NOT** open `index.html` directly in your browser, as this will cause CORS errors with ES6 modules.

## 📖 Usage

1. Open your browser to `http://localhost:3000` (auto-opens)
2. Click on the gorilla to make him jump and roar! 🦍
3. Use the mute button (🔊/🔇) to toggle sound
4. Enjoy the jungle adventure!

## 🏗️ Project Structure

```
gorilla-themed/
├── index.html                    # Entry point (ROOT level - Vite requirement)
├── package.json                  # Dependencies and scripts
├── vite.config.js                # Vite configuration
│
├── src/                          # Source code (ES6 modules)
│   ├── main.js                   # Application entry point
│   ├── styles/                   # CSS files
│   │   ├── theme.css             # Color palette, typography
│   │   ├── main.css              # Global styles
│   │   └── animations.css        # Animation keyframes
│   │
│   ├── controllers/              # Application controllers
│   │   ├── GameController.js     # Main game loop
│   │   ├── UIController.js       # UI management
│   │   └── AudioController.js    # Sound management
│   │
│   ├── models/                   # Data models
│   │   ├── GorillaState.js       # State management
│   │   ├── Animation.js          # Canvas rendering
│   │   └── Config.js             # Configuration
│   │
│   └── utils/                    # Utility functions
│
├── public/                       # Static assets
│   └── assets/
│       ├── sounds/               # Sound effects
│       └── README.md             # Asset attribution
│
└── tests/                        # Test files
    ├── unit/                     # Unit tests (Vitest)
    └── e2e/                      # E2E tests (Playwright)
```

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy to GitHub Pages

```bash
# Build the project
npm run build

# Deploy to GitHub Pages
npx gh-pages -d dist
```

Your app will be available at: `https://YOUR_USERNAME.github.io/gorilla-themed/`

### Automated Deployment (CI/CD)

The project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically:
1. Runs tests on every push to `main`
2. Builds the production bundle
3. Deploys to GitHub Pages

## 🎨 Customization

### Colors

Edit `src/styles/theme.css` to customize the color palette:

```css
:root {
  --gorilla-brown: #8B4513;
  --jungle-green: #556B2F;
  --banana-yellow: #FFD700;
  /* ... more colors */
}
```

### Sounds

Replace placeholder sounds in `public/assets/sounds/`:
1. Visit [Freesound.org](https://freesound.org)
2. Download CC0/CC-BY licensed sounds
3. Replace `gorilla-roar.mp3` and `click.mp3`

See `public/assets/README.md` for more details.

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Build Tool**: Vite 5.x
- **Graphics**: HTML5 Canvas API
- **Audio**: Web Audio API
- **Testing**: Vitest (unit), Playwright (E2E)
- **Deployment**: GitHub Pages

## 📝 Architecture Patterns

This project applies several architectural patterns:

✅ **CORS Prevention** (`cors-es6-modules`): Vite dev server prevents CORS issues
✅ **Reactive State Management**: Centralized state with event emission
✅ **MVC Pattern**: Separation of Model, View, and Controller
✅ **Mobile-First CSS**: Responsive design with breakpoints

## 🤝 Contributing

Contributions welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or personal projects!

## 🙏 Acknowledgments

- Sound effects from [Freesound.org](https://freesound.org)
- Inspired by classic gorilla games
- Built with ❤️ and 🍌

---

🦍 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
