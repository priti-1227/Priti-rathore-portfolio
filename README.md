# Priti Rathore - Full Stack Developer Portfolio

A modern, responsive portfolio website showcasing the work of Priti Rathore, a full-stack developer and Graduate Apprentice at ISRO Space Applications Centre. Built with Next.js, React, TypeScript, and Tailwind CSS featuring glassmorphism design trends from 2026.

## 👋 About

Full-stack developer passionate about building scalable web applications. Specializing in React.js, Node.js, MongoDB, and PostgreSQL with a strong foundation in computer science. Currently pursuing B.Tech in Computer Science Engineering (CGPA: 9.27) while gaining hands-on experience at ISRO.

### Contact
- **Email**: priti704607@gmail.com
- **Phone**: +91 7046073566
- **Location**: Ahmedabad, Gujarat
- **GitHub**: [github.com/priti-1227](https://github.com/priti-1227)
- **LinkedIn**: [linkedin.com/in/priti-rathore-987683237](https://www.linkedin.com/in/priti-rathore-987683237)

## ✨ Features

- Modern glassmorphism design with 2026 trends
- Fully responsive (mobile, tablet, desktop)
- Dark/Light mode with smooth transitions
- Smooth animations and micro-interactions
- SEO optimized with proper metadata
- TypeScript for type safety
- Fast performance with Next.js optimization

## 🚀 Quick Start (5 Minutes)

### Prerequisites

- Node.js v16 or higher ([download](https://nodejs.org/))
- npm or pnpm installed
- VS Code ([download](https://code.visualstudio.com/))

### Installation

1. **Extract the ZIP file** to your desired location

2. **Open in VS Code**:
   ```bash
   cd priti-portfolio
   code .
   ```

3. **Install dependencies**:
   ```bash
   pnpm install
   ```
   Or if using npm:
   ```bash
   npm install
   ```

4. **Start development server**:
   ```bash
   pnpm dev
   ```

5. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📖 Documentation

Choose the guide that works best for you:

- **[QUICKSTART.md](QUICKSTART.md)** - Quick 5-minute setup
- **[SETUP.md](SETUP.md)** - Complete detailed guide
- **[VSCODE_TIPS.md](VSCODE_TIPS.md)** - VS Code tips & tricks
- **[INSTALLATION.txt](INSTALLATION.txt)** - Visual installation guide

## 📁 Project Structure

```
priti-portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   └── client.tsx          # Client config
├── components/
│   ├── hero.tsx            # Intro section
│   ├── about.tsx           # About & skills
│   ├── experience.tsx      # Work experience
│   ├── projects.tsx        # Featured projects
│   ├── education.tsx       # Education
│   ├── contact.tsx         # Contact form
│   ├── header.tsx          # Navigation
│   ├── footer.tsx          # Footer
│   └── ui/                 # UI components
├── public/                 # Static assets
└── package.json           # Dependencies
```

## 🎨 Customize Your Portfolio

### Update Personal Info

Edit these files with your information:

- **Hero Section**: `components/hero.tsx` - Your name, title, intro
- **About**: `components/about.tsx` - Your background & skills
- **Experience**: `components/experience.tsx` - Work history
- **Projects**: `components/projects.tsx` - Your projects
- **Education**: `components/education.tsx` - School details
- **Contact**: `components/contact.tsx` - Email, phone, location
- **Skills**: `components/skills.tsx` - Technical skills

### Update Social Links

Replace URLs in these files:
- GitHub: Change `https://github.com/priti-1227`
- LinkedIn: Change `linkedin.com/in/priti-rathore-987683237`
- Email: Change `priti704607@gmail.com`

### Change Colors & Design

Edit `app/globals.css` and `tailwind.config.ts`:
```typescript
--primary: 260 80% 56%;      // Primary color
--accent: 280 85% 62%;       // Accent color
--background: 240 10% 98%;   // Background
```

## 🚀 Development Workflow

1. Edit a component file
2. Save (Ctrl+S)
3. Browser auto-refreshes
4. See changes instantly!

## 📦 Available Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm start        # Run production build
pnpm install      # Install dependencies
pnpm format       # Format code with Prettier
pnpm type-check   # TypeScript checking
pnpm lint         # Lint code
```

## 🌐 Deployment

### Deploy to Vercel (Easiest)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

### Deploy to Netlify

1. Build: `pnpm build`
2. Go to [netlify.com](https://netlify.com)
3. Upload the `.next` folder
4. Or connect GitHub for auto-deployment

## 🐛 Troubleshooting

**Port 3000 already in use?**
- Dev server uses port 3001: `http://localhost:3001`

**Module not found?**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Build errors?**
```bash
rm -rf .next
pnpm dev
```

**pnpm not installed?**
```bash
npm install -g pnpm
```

## 📚 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide Icons
- **Forms**: React Hook Form
- **Dark Mode**: Next Themes

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [shadcn/ui](https://ui.shadcn.com)

## 💡 Tips

- Use `Ctrl+K Ctrl+S` in VS Code to see keyboard shortcuts
- Install Tailwind CSS IntelliSense extension for autocomplete
- Use `Ctrl+P` in VS Code to quickly open files
- Dark mode toggle is in the header (top right)

## 🎯 Next Steps

1. ✅ Extract the ZIP file
2. ✅ Install dependencies (`pnpm install`)
3. ✅ Start dev server (`pnpm dev`)
4. ✅ Customize with your information
5. ✅ Test on different devices
6. ✅ Deploy to the web

## 📞 Support

For detailed help, refer to:
- SETUP.md - Complete setup guide
- VSCODE_TIPS.md - VS Code shortcuts & tips
- QUICKSTART.md - Fast reference guide

---

**Built with ❤️ using Next.js, React, and Tailwind CSS. Make it your own!** 🚀
