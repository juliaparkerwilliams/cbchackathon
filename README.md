# StudySpark ⚡

> **Find your flow—with a buddy.**

StudySpark is a modern study-buddy platform that pairs students in compatible focus sessions with timers, shared goals, and gentle accountability. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## ✨ Features

- 🎯 **Smart Pairing** - Match with study buddies based on goals and subjects
- ⏱️ **Focus Timers** - Pomodoro-style timers for focused sessions
- ✅ **Shared Goals** - Track progress and stay accountable together
- 📊 **Progress Analytics** - Visual insights into study patterns and streaks
- 👥 **Study Groups** - Collaborate with multiple peers simultaneously
- 🌙 **Dark Mode** - Fully supported with automatic theme detection

## 🎨 Design System

### Brand Colors
- **Primary (Spark)**: `#6C5CE7` - Indigo
- **Accent (Mint)**: `#00E5A0`
- **Accent Warm**: `#FFB86B`

### Typography
- **Headings**: Outfit (Google Fonts)
- **Body/UI**: Inter (Google Fonts)
- WCAG AA compliant color contrast

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

Visit [http://localhost:3000/app](http://localhost:3000/app) to try the app interface.

## 📁 Project Structure

```
studyspark/
├── src/
│   ├── app/
│   │   ├── app/              # App interface
│   │   │   └── page.tsx
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Landing page
│   │   └── globals.css       # Design system
│   └── components/
│       ├── app/              # App components
│       │   ├── Dashboard.tsx
│       │   ├── MatchingFlow.tsx
│       │   └── SessionInterface.tsx
│       ├── landing/          # Landing sections
│       │   ├── Hero.tsx
│       │   ├── Features.tsx
│       │   ├── HowItWorks.tsx
│       │   ├── Testimonials.tsx
│       │   └── CTA.tsx
│       ├── Logo.tsx          # Animated logo
│       ├── Navigation.tsx
│       └── Footer.tsx
└── public/
    ├── logo.svg
    └── favicon.svg
```

## 🎭 Key Components

### Landing Page
- **Hero**: Gradient hero with CTAs and social proof
- **Features**: 6-card feature grid
- **How It Works**: 4-step process visualization
- **Testimonials**: Student reviews with stats
- **CTA**: Final conversion section

### App Interface
- **Dashboard**: User stats and recent sessions
- **MatchingFlow**: Animated buddy matching
- **SessionInterface**: Pomodoro timer with goals

## 🛠️ Tech Stack

- **Next.js 16** with App Router
- **React 19** with React Compiler
- **TypeScript** for type safety
- **Tailwind CSS 4** for styling
- **Google Fonts** (Outfit & Inter)

## 📱 Responsive & Accessible

- Mobile-first responsive design
- WCAG AA color contrast compliance
- Keyboard navigation support
- Screen reader friendly

## 🎯 Demo Features

This version includes **mock data** for demonstration:
- Simulated buddy matching (3-second delay)
- Mock user statistics
- Functional Pomodoro timer
- No backend required

## 🔒 Security Note

**IMPORTANT**: This is a frontend demo. Never commit API keys or sensitive credentials to version control. Use environment variables and `.env.local` for any secrets.

## 📄 Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

Deploy easily to [Vercel](https://vercel.com/new) with zero configuration.

---

**Built with ❤️ using Next.js and Tailwind CSS**
