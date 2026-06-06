# Priti Rathore Portfolio - Local Setup Guide

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Git** (optional but recommended)
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

3. **VS Code**
   - Download from: https://code.visualstudio.com/

4. **Package Manager** - One of the following:
   - **pnpm** (recommended for this project)
   - **npm** (comes with Node.js)
   - **yarn** (optional)

---

## Step 1: Install pnpm (Recommended)

If you don't have pnpm installed, install it globally:

```bash
npm install -g pnpm
```

Verify installation:
```bash
pnpm --version
```

---

## Step 2: Extract the ZIP File

1. Download the ZIP file from v0
2. Extract it to your desired location
3. You should have a folder named something like `priti-portfolio` or similar

---

## Step 3: Open Project in VS Code

```bash
# Option 1: Using terminal
cd path/to/priti-portfolio
code .

# Option 2: Open VS Code manually
# - Open VS Code
# - File → Open Folder
# - Navigate to the extracted portfolio folder
# - Click "Open"
```

---

## Step 4: Install Dependencies

Open the terminal in VS Code:
- Press `Ctrl + `` (backtick) on Windows/Linux
- Press `Cmd + `` (backtick) on Mac

Or use: **Terminal → New Terminal**

Run the following command:

```bash
pnpm install
```

This will download all required dependencies (takes 1-2 minutes).

**Alternative if using npm:**
```bash
npm install
```

---

## Step 5: Start the Development Server

In the VS Code terminal, run:

```bash
pnpm dev
```

Or with npm:
```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.3s
```

---

## Step 6: View the Portfolio in Browser

1. Open your web browser (Chrome, Firefox, Safari, Edge)
2. Navigate to: **http://localhost:3000**
3. The portfolio will load with all the updated content and modern design

---

## Step 7: Hot Reload Development

The development server has hot reload enabled, which means:
- Any changes you make to the code will automatically refresh in the browser
- You don't need to manually restart the server

---

## Project Structure

```
priti-portfolio/
├── app/
│   ├── layout.tsx          # Main layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & animations
│   └── client.tsx          # Client setup
│
├── components/
│   ├── hero.tsx            # Hero section with intro
│   ├── about.tsx           # About & skills section
│   ├── experience.tsx      # Work experience timeline
│   ├── projects.tsx        # Featured projects
│   ├── education.tsx       # Education information
│   ├── contact.tsx         # Contact form
│   ├── blog.tsx            # Blog/GitHub updates section
│   ├── skills.tsx          # Technical skills
│   ├── open-source.tsx     # Open source contributions
│   ├── header.tsx          # Navigation header
│   ├── footer.tsx          # Footer
│   ├── mode-toggle.tsx     # Dark mode toggle
│   └── ui/                 # Reusable UI components
│
├── public/                 # Static assets (images, icons)
│
├── tailwind.config.ts      # Tailwind CSS configuration
├── package.json            # Project dependencies
├── pnpm-lock.yaml         # Dependency lock file
└── tsconfig.json          # TypeScript configuration
```

---

## Customization Guide

### Change Contact Information

Edit **components/contact.tsx**:
```typescript
const contactInfo = [
  {
    title: "Email",
    value: "your-email@gmail.com",
    link: "mailto:your-email@gmail.com",
  },
  // ... other contact info
]
```

### Update Social Links

Edit **components/hero.tsx**, **components/contact.tsx**, and **components/footer.tsx**:
- GitHub: Change `https://github.com/priti-1227` to your GitHub URL
- LinkedIn: Change LinkedIn URL to yours
- Email: Update email addresses

### Add/Remove Projects

Edit **components/projects.tsx**:
```typescript
const projects = [
  {
    title: "Your Project Name",
    description: "Description of your project",
    tags: ["Tech1", "Tech2"],
    codeLink: "https://github.com/your-repo",
  },
  // Add more projects here
]
```

### Update Skills

Edit **components/skills.tsx**:
```typescript
const skillCategories = [
  {
    category: "Frontend",
    skills: ["Skill1", "Skill2", "Skill3"],
  },
  // ... other categories
]
```

### Update Experience

Edit **components/experience.tsx**:
```typescript
const experiences = [
  {
    title: "Your Job Title",
    company: "Company Name",
    period: "Date Range",
    location: "Location",
    description: "What you did",
  },
  // Add more experiences
]
```

---

## Building for Production

When you're ready to deploy, build the production version:

```bash
pnpm build
```

This creates an optimized build in the `.next` folder.

To test the production build locally:
```bash
pnpm start
```

---

## Troubleshooting

### Port 3000 Already in Use
If port 3000 is already being used, the dev server will use port 3001:
- Access the app at: **http://localhost:3001**

To kill the process using port 3000:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing
If you get errors during `pnpm install`:

```bash
# Clear cache
pnpm store prune

# Try installing again
pnpm install
```

### Build Errors
If you get TypeScript or build errors:

```bash
# Clear Next.js cache
rm -rf .next
pnpm dev
```

### Port Issues
If you want to run on a specific port:

```bash
pnpm dev -p 5000
```

---

## VS Code Recommended Extensions

Install these extensions for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
   - By dsznajder.es7-react-js-snippets

2. **Tailwind CSS IntelliSense**
   - By bradlc.vscode-tailwindcss

3. **Prettier - Code formatter**
   - By esbenp.prettier-vscode

4. **TypeScript Vue Plugin**
   - By Vue.volar

5. **Thunder Client** or **REST Client**
   - For testing API endpoints

---

## Deployment Options

### Deploy to Vercel (Recommended)
1. Push your project to GitHub
2. Visit https://vercel.com
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

### Deploy to Netlify
1. Push your project to GitHub
2. Visit https://netlify.com
3. Click "New site from Git"
4. Select your repository
5. Build command: `pnpm build`
6. Publish directory: `.next`

### Deploy to GitHub Pages
1. Modify `next.config.mjs` for static export
2. Run `pnpm build`
3. Deploy the `out` folder

---

## Environment Variables (Optional)

If you need environment variables, create a `.env.local` file:

```bash
# .env.local
NEXT_PUBLIC_API_URL=your-api-url
```

Then access in your components:
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

---

## Common Commands Reference

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Format code with Prettier
pnpm format

# Type checking with TypeScript
pnpm type-check

# Lint code
pnpm lint
```

---

## Getting Help

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React Documentation**: https://react.dev
- **Vercel Support**: https://vercel.com/support

---

## Tips for Success

1. **Keep file naming consistent** - Use kebab-case for filenames
2. **Use semantic HTML** - Improves accessibility
3. **Test responsiveness** - Check on mobile, tablet, and desktop
4. **Regular commits** - Use meaningful commit messages
5. **Keep components small** - Easier to maintain and test

---

Happy coding! Your portfolio is now ready to showcase your amazing work! 🚀
