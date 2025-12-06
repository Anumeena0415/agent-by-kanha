# Vlands Agent Portal

A modern, production-ready Next.js frontend application for the Vlands Agent Portal. This portal allows real estate agents to learn about partnership opportunities, view commission structures, access resources, and apply to become partners.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
vlands-agent-portal/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Header/Footer
│   ├── page.tsx           # Home page
│   ├── why-partner/       # Commission & Legal page
│   ├── support/           # Tools & Resources page
│   ├── apply/             # Application form page
│   ├── api/apply/         # API route for form submission
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── HeroWith3D.tsx     # Hero section with 3D model
│   ├── StatsBar.tsx       # Animated stats bar
│   ├── Pillars.tsx        # Feature pillars grid
│   ├── CommissionTable.tsx # Commission tiers table
│   ├── ResourceCard.tsx   # Resource card component
│   ├── ApplicationForm.tsx # Partner application form
│   ├── Button.tsx         # Reusable button component
│   └── Modal.tsx          # Modal dialog component
├── data/                  # JSON data files
│   ├── site.json          # Site configuration
│   ├── commissions.json   # Commission tiers data
│   ├── stats.json         # Statistics data
│   ├── pillars.json       # Feature pillars data
│   ├── resources.json     # Support resources data
│   └── markers.json       # 3D model markers data
├── hooks/                 # Custom React hooks
│   ├── useScrollAnimation.ts
│   └── useCounter.ts
├── lib/                   # Utility functions
│   └── utils.ts
├── types/                 # TypeScript type definitions
│   └── index.ts
└── public/               # Static assets
    ├── models/           # 3D model files
    └── images/           # Image assets
```

## 🎨 Features

### Pages

1. **Home (`/`)** - Landing page with hero section, 3D interactive model, stats bar, feature pillars, and CTA
2. **Why Partner (`/why-partner`)** - Commission structure, UDS information, and partnership benefits
3. **Support (`/support`)** - Tools, certification programs, marketing materials, and dashboard preview
4. **Apply (`/apply`)** - Partner application form with validation and localStorage persistence

### Components

- **Header**: Fixed navigation with scroll effects and active link highlighting
- **Footer**: Site links and contact information
- **HeroWith3D**: Interactive 3D land model using React Three Fiber (with fallback for mobile/WebGL)
- **StatsBar**: Animated statistics counter
- **Pillars**: Feature showcase grid with hover effects
- **CommissionTable**: Responsive commission tiers table
- **ResourceCard**: Reusable resource card component
- **ApplicationForm**: Full-featured form with validation and error handling
- **Button**: Variant-based button component (primary, secondary, ghost)
- **Modal**: Accessible modal dialog with keyboard support

### 3D Integration

The project uses `@react-three/fiber` and `@react-three/drei` for 3D visualization:

- **Model Location**: `/public/models/land-demo.glb`
- **Fallback**: Static SVG map for mobile/WebGL-unsupported browsers
- **Interactivity**: Clickable markers that open modals with property information

#### Adding Your Own 3D Model

1. Place your GLB/GLTF file in `/public/models/land-demo.glb`
2. Update marker positions in `/data/markers.json` to match your model coordinates
3. The component will automatically load and display your model

**Note**: If you don't have a 3D model yet, the component will display a placeholder. You can use any GLB/GLTF file for testing.

### Data Management

All content is driven by JSON files in `/data/`:

- `site.json` - Site configuration and contact info
- `commissions.json` - Commission tiers and UDS information
- `stats.json` - Statistics for the stats bar
- `pillars.json` - Feature pillars content
- `resources.json` - Support resources and tools
- `markers.json` - 3D model marker positions and data

### Styling

- **Framework**: Tailwind CSS with custom theme
- **Colors**: Deep teal primary (#0f766e), warm gold secondary (#f59e0b)
- **Typography**: Inter font from Google Fonts
- **Animations**: Framer Motion for smooth transitions
- **Responsive**: Mobile-first design with breakpoints

### Accessibility

- Keyboard navigation support
- ARIA labels and roles
- Focus management in modals
- Color contrast meeting WCAG AA standards
- Semantic HTML structure

## 🔧 Configuration

### Tailwind Theme

Custom colors and spacing are defined in `tailwind.config.js`:

- Primary: Teal shades (`primary-*`)
- Secondary: Amber/Gold shades (`secondary-*`)
- Background: Dark slate shades (`background-*`)

### TypeScript

Type definitions are in `/types/index.ts`. All components and data structures are fully typed.

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure build settings
4. Deploy with one click

**Environment Variables**: None required for basic setup.

### Other Platforms

The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🧪 Testing

Run the test script (placeholder):

```bash
npm test
```

## 📝 Form Submission

The application form:
1. Validates all required fields client-side
2. Saves submission to `localStorage` (for demo purposes)
3. POSTs to `/api/apply` endpoint
4. Shows success/error messages

**Note**: In production, you should:
- Connect to a real database
- Send confirmation emails
- Implement proper authentication
- Add rate limiting

## 🎯 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: 3D features require WebGL support. The app gracefully falls back to static images on unsupported browsers.

## 📄 License

This project is proprietary software for Vlands.

## 🤝 Support

For questions or issues, contact: partners@vlands.com

---

Built with ❤️ using Next.js, React Three Fiber, and Tailwind CSS

