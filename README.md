# 🏘️ Kavli — Gram Panchayat Web Portal

A modern, multilingual web portal for Gram Panchayat built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🏠 Home page with animated counters and announcements ticker
- 📋 Committee & Leadership sections
- 📢 Announcements board
- 🖼️ Photo Gallery
- 📞 Contact & Grievance forms
- 🚨 Emergency information page
- 💰 Finance & Schemes pages
- 🌐 Multi-language support
- 📱 Fully responsive design
- 💬 WhatsApp integration button

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite** — lightning-fast build tool
- **Tailwind CSS** — utility-first styling
- **shadcn/ui** — accessible component library
- **Radix UI** — headless UI primitives
- **Framer Motion** — smooth animations
- **React Router DOM** — client-side routing
- **TanStack Query** — data fetching

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+) and npm installed

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/Kavli.git

# Navigate into the project
cd Kavli

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests |

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/            # shadcn/ui base components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── AnimatedCounter.tsx
│   └── ...
├── pages/             # Route-level page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Gallery.tsx
│   └── ...
├── contexts/          # React contexts (Language etc.)
├── data/              # Static data files
├── hooks/             # Custom React hooks
└── lib/               # Utility functions
```

## 🌐 Deployment

Build the project for production:

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy on **Vercel**, **Netlify**, or any static host.

## 👨‍💻 Developer

Built by **Chinmay** — B.Tech IT  
[GitHub](https://github.com/YOUR_USERNAME)
