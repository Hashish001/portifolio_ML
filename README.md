# Hassan Ebrahim Hashish - Portfolio Website

A modern, high-craft personal portfolio website for a Data Scientist & Machine Learning Engineer, built with React + TypeScript + Vite + Tailwind CSS, ready for seamless deployment on GitHub Pages.

## 🚀 Live Demo

**[View Portfolio →](https://portifolio-ml-lilac.vercel.app/)** (after deployment)

## ✨ Features

- **Dark-first dual-theme** with smooth light/dark toggle (persisted in localStorage)
- **Fully responsive** - mobile-first design, works beautifully on all devices
- **Smooth animations** with Framer Motion (respects `prefers-reduced-motion`)
- **Accessible** - semantic HTML, ARIA labels, keyboard navigation, focus management
- **GitHub Pages ready** - relative asset paths, GitHub Actions workflow included
- **Zero-config deployment** - push to main branch, auto-deploys via GitHub Actions
- **Type-safe** - strict TypeScript, well-typed data layer
- **Performance optimized** - code splitting, lazy loading, optimized builds

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, CSS Variables |
| **Animations** | Framer Motion |
| **Routing** | React Router v6 |
| **Icons** | Custom SVG icons (zero dependencies) |
| **Utilities** | clsx, tailwind-merge |
| **Deployment** | GitHub Pages + GitHub Actions |

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   └── profile.jpeg          # Your profile photo
│   │   ├── projects/                 # Project screenshots go here
│   │   │   └── placeholder.svg       # Fallback image
│   │   └── CV ML.pdf                 # Your CV for download
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Badge.tsx
│   │       └── Icon.tsx
│   ├── data/
│   │   └── portfolio.ts              # 🎯 SINGLE SOURCE OF TRUTH
│   ├── hooks/
│   │   └── useTheme.ts
│   ├── utils/
│   │   └── cn.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/
│   └── deploy.yml                    # GitHub Actions deployment
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎯 Centralized Data Management

**All portfolio content lives in `src/data/portfolio.ts`** - this is the single source of truth. Update this file to modify any content without touching UI components.

### Adding a New Project

1. **Add images** to `public/assets/projects/`
   - `my-project-cover.jpg` (main thumbnail, 16:9 aspect recommended)
   - `my-project-1.jpg`, `my-project-2.jpg` (optional gallery images)

2. **Add entry to `projects` array** in `src/data/portfolio.ts`:

```typescript
{
  id: 'my-project-slug',              // unique, lowercase, hyphenated
  title: 'My Awesome Project',
  description: 'Short description for card view',
  longDescription: 'Detailed description for modal',
  problem: 'What problem does this solve?',
  approach: 'Methodology/architecture used',
  techStack: ['Python', 'PyTorch', 'FastAPI', 'Docker'],
  keyResults: [
    'Metric 1: XX%',
    'Metric 2: YY ms latency',
    'Achievement 3'
  ],
  coverImage: '/assets/projects/my-project-cover.jpg',
  gallery: [
    '/assets/projects/my-project-1.jpg',
    '/assets/projects/my-project-2.jpg',
  ],
  githubUrl: 'https://github.com/yourusername/repo',
  liveDemoUrl: 'https://your-demo.com',  // optional
  featured: true,                       // shows in hero highlight
  tags: ['deep-learning', 'mlops', 'cv'], // for filtering
},
```

3. **Run locally** to verify: `npm run dev`

4. **Commit & push** - GitHub Actions handles the rest!

### Project Tags (for filtering)

Available tags in `projectTags`:
- `deep-learning` - Deep Learning, Neural Networks
- `ml` - Traditional Machine Learning
- `mlops` - MLOps, Deployment, Docker, FastAPI
- `cv` - Computer Vision
- `nlp` - Natural Language Processing
- `genai` - Generative AI, LLMs, RAG, GANs
- `bi` - Business Intelligence, Dashboards

### Updating Other Sections

| Section | Location in `portfolio.ts` |
|---------|---------------------------|
| Personal info | `personalInfo` object |
| Hero stats | `quickStats` array |
| Skills | `skills` array |
| Experience | `experience` array |
| Education | `education` array |
| Certifications | `certifications` array |
| Contact links | `contactLinks` array |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/hassanhashish33/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the site.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## 🌐 Deployment to GitHub Pages

### Automatic (Recommended)

1. **Enable GitHub Pages** in repository settings:
   - Go to Settings → Pages
   - Source: "GitHub Actions"

2. **Push to main branch**:
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

3. **Watch the magic** - GitHub Actions will:
   - Install dependencies
   - Build the project
   - Deploy to `gh-pages` branch
   - Your site goes live at `https://hassanhashish33.github.io/`

### Manual Deployment

```bash
# Build for production
npm run build

# The dist/ folder is ready to deploy to any static host
# For GitHub Pages manually:
npx gh-pages -d dist
```

## 🎨 Customization

### Colors & Theme

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // Your brand primary
    // ... other shades
  },
  dark: {
    900: '#0f172a',  // Your dark background
    // ... other shades
  },
}
```

### Fonts

The project uses **Inter** (UI) and **JetBrains Mono** (code) from Google Fonts. Change in `index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@...');
```

### Animations

Framer Motion variants are defined inline in components. Global keyframes in `tailwind.config.js`.

## 📸 Adding Project Images

### Directory Structure

```
public/assets/projects/
├── srgan-cover.jpg          # Main card image
├── srgan-architecture.png   # Gallery image 1
├── srgan-results.png        # Gallery image 2
├── medai-cover.jpg
├── medai-pipeline.png
├── churn-cover.jpg
└── placeholder.svg          # Fallback (already exists)
```

### Image Guidelines

| Property | Recommendation |
|----------|----------------|
| **Cover image** | 16:9 aspect, ~800x450px, WebP/JPG |
| **Gallery images** | Any aspect, max 1200px wide |
| **File size** | < 200KB each for fast loading |
| **Naming** | `project-slug-description.ext` |

### Missing Images

If a project has no `coverImage`, a clean placeholder with the project title shows automatically. The gallery gracefully handles missing images.

## ♿ Accessibility

- Semantic HTML5 elements (`<main>`, `<section>`, `<nav>`, `<article>`)
- ARIA labels on interactive elements
- Focus-visible outlines for keyboard navigation
- Color contrast ratios meet WCAG AA
- `prefers-reduced-motion` respected
- Alt text on all images
- Form labels properly associated

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

## 🤝 Contributing

This is a personal portfolio, but feel free to:
1. Fork the repo
2. Create a feature branch
3. Submit a PR with improvements

## 📄 License

MIT License - feel free to use as a template for your own portfolio!

## 🙏 Acknowledgments

- **Design inspiration**: Modern AI/ML research portfolios
- **Icons**: Custom SVG (no external dependencies)
- **Fonts**: Inter & JetBrains Mono via Google Fonts
- **Deployment**: GitHub Pages + Actions

---

**Built with ❤️ by Hassan Ebrahim Hashish**

[📧 Email](mailto:hassanhashish33@gmail.com) · [💼 LinkedIn](https://linkedin.com/in/hassan-ibrahem-0b0ab32a5) · [🐙 GitHub](https://github.com/Hashish001/)
