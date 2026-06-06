# VS Code Tips & Tricks for This Project

## Essential Setup in VS Code

### 1. Open Integrated Terminal
- Press `` Ctrl + ` `` (backtick key)
- Or: **Terminal → New Terminal**
- This opens a terminal at your project root

### 2. Install Recommended Extensions

Click the Extensions icon (left sidebar) or press `Ctrl+Shift+X`

**Highly Recommended:**
1. **Tailwind CSS IntelliSense**
   - Provides autocomplete for Tailwind classes
   - Search: `tailwindcss`
   - Install from: bradlc.vscode-tailwindcss

2. **ES7+ React/Redux/React-Native Snippets**
   - Quick code snippets for React
   - Search: `es7 react`
   - Install from: dsznajder.es7-react-js-snippets

3. **Prettier - Code formatter**
   - Auto-formats your code
   - Search: `prettier`
   - Install from: esbenp.prettier-vscode

4. **TypeScript Vue Plugin**
   - Better TypeScript support
   - Search: `typescript vue`
   - Install from: Vue.volar

---

## Running the Project in VS Code

### Method 1: Using Terminal (Easiest)
```bash
# In the VS Code terminal
pnpm dev
```

### Method 2: Using Run & Debug
1. Press `Ctrl+Shift+D` (Debug panel)
2. Click "Create a launch.json file"
3. Select "Node.js"
4. Save and press F5 to run

---

## Useful Keyboard Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Open File | Ctrl+P | Cmd+P |
| Search in Files | Ctrl+Shift+F | Cmd+Shift+F |
| Open Terminal | Ctrl+` | Cmd+` |
| Toggle Sidebar | Ctrl+B | Cmd+B |
| Quick Fix | Ctrl+. | Cmd+. |
| Format Document | Shift+Alt+F | Shift+Option+F |
| Go to Line | Ctrl+G | Cmd+G |
| Comment Line | Ctrl+/ | Cmd+/ |
| Duplicate Line | Shift+Alt+Down | Shift+Option+Down |
| Delete Line | Ctrl+Shift+K | Cmd+Shift+K |

---

## File Navigation

### Quick Open File
Press `Ctrl+P` and start typing:
- `hero` → Opens hero.tsx
- `contact` → Opens contact.tsx
- `project` → Opens projects.tsx

### Go to Definition
- Right-click a function/component
- Select "Go to Definition"
- Or press `F12`

### Find All References
- Right-click a function/component
- Select "Find All References"
- Shows everywhere it's used

---

## Code Snippets

### React Component Snippet
Type `rfc` and press Tab:
```typescript
export default function ComponentName() {
  return (
    <div>
      
    </div>
  )
}
```

### Arrow Function Snippet
Type `arrow` and press Tab:
```typescript
const functionName = () => {
  
}
```

### Try/Catch Snippet
Type `try` and press Tab:
```typescript
try {
  
} catch (error) {
  
}
```

---

## Debugging Tips

### Add Console Logs
```typescript
console.log("[v0] Variable name:", variableName)
```

### View Console in Browser
1. Open browser dev tools: `F12`
2. Go to "Console" tab
3. You'll see all your console.log outputs

### Debug in VS Code
1. Set a breakpoint (click on line number)
2. Press `F5` to start debugging
3. Use debug toolbar to step through code

---

## File Organization

### Organize Imports
- VS Code automatically imports components
- You'll see import suggestions
- Press `Ctrl+.` for quick fixes and imports

### Auto Format on Save
1. Press `Ctrl+,` (Open Settings)
2. Search: "format on save"
3. Enable "Editor: Format On Save"
4. Now code auto-formats when you save

---

## Useful Extensions Settings

### Prettier Settings
Create `.prettierrc` file in project root:
```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "all"
}
```

### VS Code Workspace Settings
Create `.vscode/settings.json`:
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

---

## Editing Efficiently

### Multi-Cursor Editing
- Hold `Ctrl` and click to add multiple cursors
- Type to edit all locations at once
- Great for renaming similar items

### Find and Replace
- Press `Ctrl+H`
- Enter find text
- Enter replace text
- Click "Replace All" to replace all instances

### Rename Symbol
- Right-click a function name
- Select "Rename Symbol"
- Type new name
- All references update automatically

---

## Git Integration (Optional)

### View Changes
- Click "Source Control" icon (left sidebar)
- See all modified files
- Click file to see changes

### Commit Changes
1. Stage changes (click +)
2. Type commit message
3. Press Ctrl+Enter to commit
4. Or click "Commit" button

### Terminal Git Commands
```bash
# Initialize git (first time only)
git init

# Add all changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push
```

---

## Performance Tips

### Hide Unused Extensions
- In Extensions sidebar
- Disable extensions you don't use
- Improves VS Code speed

### Use Focus Mode
- Press `Ctrl+K Z` (Zen Mode)
- Full screen, distraction-free editing
- Press `Esc Esc` to exit

### Organize Workspace
- Open multiple folders: **File → Add Folder to Workspace**
- Save workspace: **File → Save Workspace As**

---

## Common Workflows

### Adding a New Section
1. Create new file in `components/`
2. Type `rfc` and press Tab for component snippet
3. Write your component
4. Import in `app/page.tsx`
5. Add to the page layout

### Editing a Component
1. Open component file (Ctrl+P)
2. Make changes
3. Save (Ctrl+S)
4. Browser auto-refreshes
5. See changes instantly

### Updating Contact Info
1. Open `components/contact.tsx`
2. Find contactInfo array
3. Edit email, phone, location
4. Save and check browser

---

## Helpful Links

- [VS Code Documentation](https://code.visualstudio.com/docs)
- [VS Code Extensions](https://marketplace.visualstudio.com/vscode)
- [Keyboard Shortcuts Reference](https://code.visualstudio.com/docs/getstarted/keybindings)
- [React in VS Code](https://code.visualstudio.com/docs/nodejs/reactjs-tutorial)

---

## Pro Tips

1. **Use Command Palette**: Press `Ctrl+Shift+P` for any VS Code command
2. **Customize Theme**: Choose a dark/light theme you like
3. **Font Size**: Zoom in/out with `Ctrl+` or `Ctrl-`
4. **Breadcrumb Navigation**: See file path at top, click to navigate
5. **Minimap**: Preview of your file on right side (toggle with `Ctrl+Shift+P` → "Minimap")

---

## Troubleshooting in VS Code

**IntelliSense not working?**
- Reload VS Code: `Ctrl+Shift+P` → "Reload Window"

**Extensions not showing?**
- Reinstall extension
- Restart VS Code

**Terminal not working?**
- Create new terminal: `Ctrl+` `

**File not saving?**
- Check if file is read-only (look for lock icon in tab)
- Click lock to unlock

---

Happy coding in VS Code! 🚀
