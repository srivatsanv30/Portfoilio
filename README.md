# Srivatsan V — Portfolio (React)

Converted from the original single-file HTML portfolio into a Vite + React project.

## Structure

```
srivatsan-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx            # Root component — wires up all sections + global state
│   ├── index.css          # All original styles (CSS variables, animations, layout)
│   ├── hooks/
│   │   └── useReveal.js   # Scroll-reveal IntersectionObserver hook
│   └── components/
│       ├── CustomCursor.jsx
│       ├── Loader.jsx
│       ├── ProgressBar.jsx
│       ├── Navbar.jsx
│       ├── Hero.jsx        # Typewriter effect + particles + mouse glow
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Experience.jsx
│       ├── Services.jsx
│       ├── Contact.jsx     # Contact form with send-state
│       ├── Footer.jsx
│       ├── BackToTop.jsx
│       └── EasterEgg.jsx   # Click the logo 5x
```

## What was preserved

- All original CSS (dark/light theme via `[data-theme="light"]`, animations, gradients, bento grid, timeline, etc.) — copied as-is into `src/index.css`.
- All interactive behavior: custom cursor, scroll progress bar, nav blur-on-scroll, typewriter hero text, scroll-reveal animations, theme toggle (persisted to `localStorage`), particle effects, logo-click easter egg, and the contact form's fake-send state.
- Content is unchanged — same copy, same project/skill/experience data.

## What changed in the conversion

- Static content (skills, projects, timeline, services, contact links) was extracted into small arrays at the top of each component and rendered with `.map()`, instead of hardcoded HTML — makes it easy to edit your info without touching JSX/markup.
- Vanilla DOM manipulation (`document.getElementById(...).classList`) was replaced with React state (`useState`) and `useEffect`, since directly poking the DOM fights against React's rendering model.
- The `<form>` no longer relies on inline `onclick`; it uses a controlled `onSubmit` handler.
- Live "Live Demo" / "GitHub" project links, social icons, and resume download are still placeholders (`#` or `alert(...)`, matching your original) — swap in your real URLs where noted.

## Getting started

```bash
cd srivatsan-portfolio
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Things you'll probably want to fill in

- Real links for GitHub, LinkedIn, Twitter, and each project's "Live Demo" / "GitHub" buttons (currently `#`).
- A real resume file/link behind "Download Resume" (currently just shows an alert).
- Swap the emoji/icon placeholders for actual icons (e.g. `lucide-react` or `react-icons`) if you want less "emoji" and more polish.
