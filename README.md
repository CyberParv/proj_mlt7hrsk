# La Dolce Vita

> Authentic Italian Cuisine in the Heart of the City

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## About

Experience authentic Italian cuisine at La Dolce Vita. Family recipes passed through four generations, fresh handmade pasta, and an award-winning wine selection. Reserve your table today.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action
- Customer testimonials

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |

## Pages

- **Home** (`/`) — hero, feature-split, menu-grid, cta-banner, feature-split, image-gallery, testimonials, contact-info
- **Menu** (`/menu`) — hero-simple, menu-tabbed, feature-highlight
- **Reservations** (`/reservations`) — hero-simple, reservation-form, feature-split, info-cards
- **About** (`/about`) — hero-simple, feature-split, content-centered, team-grid, logo-grid
- **Contact** (`/contact`) — hero-simple, contact-split, contact-form, map-embed

## Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── menu/
│   │   └── page.tsx
│   ├── page.tsx
│   └── reservations/
│       └── page.tsx
├── components/
│   ├── AboutSection.tsx
│   ├── CTABanner.tsx
│   ├── ContactForm.tsx
│   ├── FeatureSplit.tsx
│   ├── FeaturesSection.tsx
│   ├── Footer.tsx
│   ├── GallerySection.tsx
│   ├── HeroSection.tsx
│   ├── LocationSection.tsx
│   ├── MapEmbed.tsx
│   ├── MenuCard.tsx
│   ├── MenuPreviewSection.tsx
│   ├── MenuTabs.tsx
│   ├── Navbar.tsx
│   ├── ReservationSection.tsx
│   ├── SectionHeading.tsx
│   ├── SimpleHero.tsx
│   ├── TestimonialsSection.tsx
│   └── ui/
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       └── textarea.tsx
├── lib/
│   └── utils.ts
├── next.config.js
└── tailwind.config.ts
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#722F37](https://via.placeholder.com/15/722F37/000000?text=+) | `#722F37` |
| Secondary | ![#606C38](https://via.placeholder.com/15/606C38/000000?text=+) | `#606C38` |
| Accent | ![#DDA15E](https://via.placeholder.com/15/DDA15E/000000?text=+) | `#DDA15E` |
| Background | ![#FEFAE0](https://via.placeholder.com/15/FEFAE0/000000?text=+) | `#FEFAE0` |

## Typography

- **Headings:** Cormorant Garamond
- **Body:** Lato

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mlt7hrsk.git

# Navigate to the project
cd proj_mlt7hrsk

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mlt7hrsk)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
