# Pick Thu Lang Thang – Pickleball Club Website

A private pickleball club website for Sydney-based Pick Thu Lang Thang.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** – Permanent Marker, Pacifico, Nunito

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
  page.tsx          # Root page with lang state
  layout.tsx        # HTML shell + metadata
  globals.css       # Tailwind base + CSS vars + font imports

components/
  Navbar.tsx        # Sticky nav + language toggle + mobile hamburger
  Hero.tsx          # Full-width hero with headline + badge
  Announcements.tsx # 4-card announcements strip
  Schedule.tsx      # 3 upcoming session cards
  Members.tsx       # Member pickle avatar grid
  Gallery.tsx       # 5-photo gallery strip
  Footer.tsx        # Footer with logo + tagline

public/
  images/           # Drop your real photos here:
    hero-court.jpg
    tshirt.jpg
    food.jpg
    gallery-thumb.jpg
    gallery-1.jpg
    gallery-2.jpg
    gallery-3.jpg
    gallery-4.jpg
    gallery-5.jpg
```

## Adding Real Photos

Drop your photos into `public/images/` with the filenames listed above.
The site gracefully hides any images that fail to load (placeholder gradient shown instead).

## Language Toggle

The site supports English (`en`) and Vietnamese (`vi`). All text is defined in
translation objects at the top of each component file — easy to edit.

## Customization

- **Colors**: Defined as CSS variables in `globals.css` and as Tailwind tokens in `tailwind.config.ts`
- **Members**: Edit the `members` array in `components/Members.tsx`
- **Schedule**: Edit the `sessions` array in `components/Schedule.tsx`
- **Announcements**: Edit the `cards` array in `components/Announcements.tsx`

## Design Tokens

| Token | Value | Use |
|-------|-------|-----|
| `cream` | `#F5F0E8` | Page background |
| `cream-dark` | `#EDE8DC` | Alternating section bg |
| `forest` | `#1C3A2B` | Primary dark green |
| `forest-light` | `#2A5240` | Hover/accent green |
| `pickle` | `#D4E157` | Lime green accent |
| `yellow-accent` | `#F5C842` | Yellow highlight |
