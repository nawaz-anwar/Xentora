# Xentora - Global IT Consulting Website

A modern, 3D-enhanced website for Xentora, a global IT consultancy specializing in software engineering and cloud solutions.

## Features

- **3D Interactive Elements**: Three.js powered 3D animations and interactive components
- **Modern Design**: Clean, minimal design with dark mode and premium aesthetics
- **Performance Optimized**: Built with Next.js 14 and optimized for speed
- **Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Smooth Animations**: Framer Motion powered animations and transitions

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js + React Three Fiber
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── industries/        # Industries page
│   ├── case-studies/      # Case studies page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── 3d/               # 3D components
│   ├── about/            # About page components
│   ├── services/         # Services page components
│   ├── industries/       # Industries page components
│   ├── case-studies/     # Case studies components
│   ├── contact/          # Contact page components
│   ├── Navigation.tsx    # Main navigation
│   ├── Footer.tsx        # Footer component
│   ├── Hero.tsx          # Hero section
│   └── Services.tsx      # Services section
└── public/               # Static assets
```

## Pages

- **Home**: Hero section with 3D animations and services overview
- **About**: Company information, process, and values
- **Services**: Detailed service offerings and tech stack
- **Industries**: Industry-specific solutions and expertise
- **Case Studies**: Success stories and project results
- **Contact**: Lead-focused contact form and information

## Design System

### Colors
- Primary: Deep Space Blue / Charcoal Black
- Accent: Electric Cyan (#00d4ff)
- Secondary: Purple (#8b5cf6) and Teal (#14b8a6)
- Background: Dark mode first approach

### Typography
- Headings: Space Grotesk
- Body: Inter
- Enterprise-grade font weight hierarchy

## Performance

- Lighthouse score target: 90+
- Optimized 3D shaders and lazy loading
- Image optimization with Next.js
- Minimal bundle size with tree shaking

## Deployment

The project is ready for deployment on Vercel:

```bash
npm run build
```

## License

© 2024 Xentora. All rights reserved.