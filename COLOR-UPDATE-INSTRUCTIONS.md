# Color Update Instructions

## ✅ Color Scheme Updated

The accent color has been changed from red (#ef4444) to blue (#2596be) in the Tailwind configuration.

## 🔄 IMPORTANT: Restart Required

**The color changes will NOT appear until you restart the development server.**

### Steps to Apply Color Changes:

1. **Stop the dev server** (Ctrl+C in terminal)

2. **Restart the dev server**:
   ```bash
   npm run dev
   ```

3. **Hard refresh your browser**:
   - Windows/Linux: Ctrl + Shift + R
   - Mac: Cmd + Shift + R

## What Will Change:

All of these elements will now be blue (#2596be) instead of red:

### Homepage:
- ✅ "Call 24/7" button in Hero section
- ✅ "Call 24/7" button in Header
- ✅ Mobile sticky call button
- ✅ 24/7 Emergency icons
- ✅ Emergency checkmarks in How It Works
- ✅ Emergency notice boxes

### Service Pages:
- ✅ "Call 24/7" buttons in ServiceHero
- ✅ Emergency icons in TrustBadgesRow
- ✅ Form submit buttons

### Other Pages:
- ✅ About page CTA buttons
- ✅ Contact page emergency notice box
- ✅ Contact page call button
- ✅ Service Areas page CTA button

## Color Palette Now:

- **Primary**: #098DE3 (Royal Blue) - main buttons, links
- **Accent**: #2596be (Your Blue) - emergency CTAs, call buttons ⭐ NEW
- **Deep Navy**: #021B53 - headings
- **Medium Blue**: #064393 - secondary elements

## If Colors Still Don't Change:

1. Clear browser cache
2. Check terminal for any Tailwind compilation errors
3. Make sure tailwind.config.ts was saved properly
4. Try deleting .next folder and restarting:
   ```bash
   rm -rf .next
   npm run dev
   ```

The color is properly configured - just needs a server restart to compile the new Tailwind classes!
