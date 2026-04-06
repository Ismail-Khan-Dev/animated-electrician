# ⚡ Premium Electrician Interface

A modern, high-performance landing page for professional electrical services. Built with React, TypeScript, and GSAP animations, this site showcases residential, commercial, and smart home electrical solutions with a premium user experience.

**🌐 [Live Demo](https://animated-electrician.vercel.app)** · **🐛 [Report Bug](https://github.com/Ismail-Khan-Dev/animated-electrician/issues)** · **✨ [Request Feature](https://github.com/Ismail-Khan-Dev/animated-electrician/issues)**

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Customization](#-customization)
- [Performance](#-performance)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## ✨ Features

### 🎨 **Design & UX**
- **Premium Dark Theme** — Sophisticated dark color scheme with gold accents
- **GSAP Scroll Animations** — Smooth, scroll-triggered animations with section pinning
- **Responsive Layout** — Fully responsive across mobile, tablet, and desktop
- **Modern UI Components** — 40+ shadcn/ui components for consistent design language
- **Grain Texture Overlay** — Subtle visual texture for premium aesthetic

### 🔧 **Service Sections**
- **Hero Section** — Engaging hero with animated call-to-action
- **Safety & Inspections** — Electrical safety services and compliance
- **Smart Home Integration** — Home automation and IoT device setup
- **Panel Upgrades** — Electrical panel upgrade services
- **EV Charger Installation** — Electric vehicle charger installation
- **Commercial Services** — Commercial electrical solutions
- **Trust Signals** — Certifications, testimonials, and guarantees
- **Contact Form** — Lead generation form with validation
- **Professional Footer** — Navigation links and social proof

### ⚙️ **Technical**
- **TypeScript** — Full type safety across the codebase
- **Component Architecture** — Modular, reusable components
- **Toast Notifications** — Sonner-powered user feedback
- **Form Validation** — Zod schema validation with React Hook Form
- **Optimized Build** — Fast development and production builds with Vite

---

## 🛠 Tech Stack

| Category        | Technology                          |
|-----------------|-------------------------------------|
| **Framework**   | React 19 + TypeScript               |
| **Build Tool**  | Vite 7                              |
| **Styling**     | Tailwind CSS 3.4 + shadcn/ui        |
| **Animations**  | GSAP 3 + ScrollTrigger              |
| **UI Library**  | Radix UI (40+ components)           |
| **Forms**       | React Hook Form + Zod Validation    |
| **Icons**       | Lucide React                        |
| **Charts**      | Recharts                            |
| **Notifications**| Sonner                             |
| **Linting**     | ESLint + TypeScript ESLint          |

---

## 📁 Project Structure

```
premium-electrician-site/
├── public/                     # Static assets
│   ├── hero_panel_hands.jpg
│   ├── panel_upgrade_closeup.jpg
│   ├── ev_charger_exterior.jpg
│   ├── commercial_electrical_room.jpg
│   ├── safety_panel_closeup.jpg
│   └── smart_living_room.jpg
│
├── src/
│   ├── components/ui/          # shadcn/ui reusable components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── form.tsx
│   │   └── ... (40+ components)
│   │
│   ├── sections/               # Page sections (feature modules)
│   │   ├── Navigation.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SafetySection.tsx
│   │   ├── SmartHomeSection.tsx
│   │   ├── PanelUpgradeSection.tsx
│   │   ├── EVChargerSection.tsx
│   │   ├── CommercialSection.tsx
│   │   ├── TrustSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   │
│   ├── lib/                    # Utilities and helpers
│   │   └── utils.ts            # cn() utility for class merging
│   │
│   ├── App.tsx                 # Root component with GSAP setup
│   ├── App.css                 # Component-specific styles
│   ├── index.css               # Global styles and Tailwind directives
│   └── main.tsx                # Application entry point
│
├── index.html                  # HTML entry point
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── vercel.json                 # Vercel deployment configuration
└── package.json                # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.0.0
- **npm** ≥ 10.0.0 (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/Ismail-Khan-Dev/animated-electrician.git
cd animated-electrician

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

| Command               | Description                                    |
|-----------------------|------------------------------------------------|
| `npm run dev`         | Start development server with hot reload       |
| `npm run build`       | Build for production (TypeScript + Vite)       |
| `npm run preview`     | Preview production build locally               |
| `npm run lint`        | Run ESLint to check code quality               |

---

## 🌐 Deployment

### Vercel (Recommended)

This project is pre-configured for Vercel deployment:

1. **Connect Repository**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import this repository from GitHub

2. **Configure Settings**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Deploy**
   - Click **Deploy**
   - Your site will be live at `https://<your-project>.vercel.app`

### Manual Deployment

```bash
# Build for production
npm run build

# The output will be in the /dist folder
# Deploy the /dist folder to your hosting provider
```

---

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to modify the color scheme:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Modify primary, accent, dark-bg, etc.
      }
    }
  }
}
```

### Adding New Sections

1. Create a new component in `src/sections/`
2. Import and add it to `src/App.tsx`
3. Optionally add GSAP animations using `useLayoutEffect`

### Modifying Animations

GSAP animations are configured in `src/App.tsx`. Each section can define its own `ScrollTrigger` configuration:

```tsx
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from('.element', {
      scrollTrigger: {
        trigger: '.trigger',
        start: 'top center',
        pin: true,
      }
    });
  });
  return () => ctx.revert();
}, []);
```

### Updating Content

All section content lives in their respective `src/sections/*.tsx` files. Simply edit the JSX to update text, images, and links.

---

## ⚡ Performance

- **Build Size**: Optimized with Vite's code splitting and tree shaking
- **Image Optimization**: Consider using WebP format and lazy loading for production
- **Animation Performance**: GSAP uses GPU-accelerated transforms
- **Lighthouse Score**: Optimized for accessibility and SEO

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

**Ismail Khan**  
- GitHub: [@Ismail-Khan-Dev](https://github.com/Ismail-Khan-Dev)
- Project Link: [https://github.com/Ismail-Khan-Dev/animated-electrician](https://github.com/Ismail-Khan-Dev/animated-electrician)

---

<p align="center">Made with ⚡ and ❤️</p>
