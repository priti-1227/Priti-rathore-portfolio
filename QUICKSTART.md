# Quick Start - 5 Minutes to Run

## Fastest Way to Get Started

### 1. Open Terminal in Your Folder
```bash
# Navigate to your project folder
cd priti-portfolio
```

### 2. Install Dependencies (2 minutes)
```bash
pnpm install
```
Or use npm if you don't have pnpm:
```bash
npm install
```

### 3. Start Development Server (30 seconds)
```bash
pnpm dev
```

### 4. View in Browser
Open your browser and go to:
```
http://localhost:3000
```

**That's it! You're done! 🎉**

---

## Stopping the Server

Press `Ctrl + C` in the terminal to stop the dev server.

---

## Making Changes

1. Edit any file in the project
2. Save the file (Ctrl+S)
3. Browser automatically refreshes
4. See your changes instantly!

---

## What to Edit

- **Your name/title**: `components/hero.tsx`
- **About you**: `components/about.tsx`
- **Your projects**: `components/projects.tsx`
- **Your experience**: `components/experience.tsx`
- **Contact info**: `components/contact.tsx`
- **Skills**: `components/skills.tsx`

---

## Common Issues

**"Port 3000 already in use?"**
- The dev server will use 3001 instead
- Go to: `http://localhost:3001`

**"Command not found: pnpm"**
- Install pnpm first: `npm install -g pnpm`
- Or use npm instead: `npm install` and `npm run dev`

**"Module not found error"**
- Delete `node_modules` folder
- Delete `pnpm-lock.yaml` file
- Run `pnpm install` again

---

## Next Steps

1. Customize your portfolio with your information
2. Add your own projects
3. Update your social links
4. Deploy to Vercel or Netlify
5. Share with the world!

---

**Need detailed help?** Read `SETUP.md` for complete instructions.
