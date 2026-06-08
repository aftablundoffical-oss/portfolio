# ⚡ Premium Interactive 3D Developer Portfolio

A sleek, state-of-the-art cyberpunk-themed developer portfolio built with React, Vite, Tailwind CSS v4, Three.js (React Three Fiber), Framer Motion, GSAP, and Lenis for ultra-smooth scrolling.

## 🚀 Features

- **3D Interactive Background & Scene**: Ambient particles and futuristic globes built with Three.js, `@react-three/fiber`, and `@react-three/drei`.
- **Cyberpunk Aesthetics**: Custom neon-glow themes, grid lines, custom magnetic cursor, interactive loading screen, and glitch text effects.
- **Ultra-Smooth Scrolling**: Integrated with `lenis` to deliver a premium, fluid scrolling experience.
- **Fluid & Responsive Animations**: Powered by GSAP and Framer Motion for high-performance transitions and micro-interactions.
- **Modern Tech Stack**: Vite 6, React 19, and the newly released Tailwind CSS v4.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **3D Graphics**: [Three.js](https://threejs.org/) / [React Three Fiber](https://r3f.docs.pmnd.rs/) / [Drei](https://github.com/pmndrs/drei)
- **Animation**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://gsap.com/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 📂 Project Structure

```text
portfolio/
├── dist/                # Production build output
├── node_modules/        # Package dependencies
├── src/
│   ├── components/      # React functional components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroGlobe3D.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Testimonials.jsx
│   │   ├── ThreeParticlesBg.jsx
│   │   └── Timeline.jsx
│   ├── hooks/           # Custom React hooks
│   ├── App.jsx          # Main application layout and structure
│   ├── index.css        # Tailwind v4 configuration and global styles
│   └── main.jsx         # App entry point
├── .gitignore           # Git ignore list
├── index.html           # Main entry HTML
├── package.json         # Scripts and dependencies
└── vite.config.js       # Vite configuration
```
