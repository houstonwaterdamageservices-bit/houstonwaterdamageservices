# Houston Water Damage Services - Homepage

A high-converting Next.js homepage for a local water damage restoration business in Houston, TX. Built with Next.js 14+ App Router, TypeScript, and Tailwind CSS.

## Features

- **SEO Optimized**: Strategic keyword placement for local search rankings
- **Mobile-First Design**: Fully responsive with mobile sticky CTA bar
- **13 Custom Components**: Header, Hero, Services, Process, Reviews, FAQ, Contact Form, and more
- **JSON-LD Schema**: LocalBusiness structured data for rich search results
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance**: Optimized images with Next.js Image component

## Tech Stack

- Next.js 14.2.18 (App Router)
- TypeScript 5
- Tailwind CSS 3.4
- React Icons 5
- React 18

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the homepage.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
houstonwaterdamageservices/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   └── home/               # Homepage components
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── QuickIntro.tsx
│       ├── ServicesGrid.tsx
│       ├── HowItWorks.tsx
│       ├── WhyChooseUs.tsx
│       ├── ServiceAreas.tsx
│       ├── Reviews.tsx
│       ├── InsuranceHelp.tsx
│       ├── FAQ.tsx
│       ├── EstimateForm.tsx
│       ├── Footer.tsx
│       └── MobileStickyBar.tsx
├── public/                 # Static assets
└── package.json
```

## SEO Keywords

The homepage is optimized for these primary keywords:

1. **Primary**: Houston Water Damage Restoration
2. **Secondary**: Houston water damage services, cleanup, repair, remediation, company, contractors, recovery

All keywords are naturally integrated throughout the content per SEO best practices.

## Contact Information (Placeholder)

- **Phone**: +1 (305) 399-8248
- **Email**: help@houstonwaterdamgeservices.com
- **Service Area**: Houston, TX and surrounding areas

## Next Steps

1. Replace placeholder phone number and email with real contact info
2. Add real hero image to `/public/hero-water-damage.jpg`
3. Update company address in JSON-LD schema
4. Create additional service pages (linked from homepage)
5. Set up form submission backend for EstimateForm component
6. Add Google Analytics tracking
7. Configure domain and deploy

## License

Private - All rights reserved
