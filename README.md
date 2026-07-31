# Portfolio Website

An interactive 3D portfolio built with React, Three.js, and GSAP. Features animated 3D scenes, scroll-driven interactions, and a responsive layout suitable for developers and designers.

**Live demo on Vercel:** [https://3d-portfolio-paree.vercel.app](https://3d-portfolio-paree.vercel.app)

**Repository:** [github.com/pareekmannu/portfolio-website-](https://github.com/pareekmannu/portfolio-website-)

---

## Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React 19, Vite 6 |
| 3D | Three.js, React Three Fiber, Drei |
| Animation | GSAP |
| Styling | Tailwind CSS 4 |

---

## Features

- Animated 3D hero and contact sections
- GSAP-powered scroll interactions
- Interactive tech stack showcase
- Experience, testimonials, and contact sections
- Fully responsive layout

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)

### Installation

```bash
git clone https://github.com/pareekmannu/portfolio-website-.git
cd portfolio-website-
npm install
```

### Environment Variables

Copy the example file and fill in your [EmailJS](https://www.emailjs.com/) credentials for the contact form:

```bash
# Windows
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

The site runs without EmailJS credentials; only the contact form submission will be disabled until they are configured.

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## Deployment

This project is configured for [Vercel](https://vercel.com/) (free tier).

- Production deployment verified at: [https://3d-portfolio-paree.vercel.app](https://3d-portfolio-paree.vercel.app)

### Deploy via Vercel CLI

```bash
npx vercel@latest deploy --prod
```

Add the same environment variables from `.env` in your Vercel project settings under **Environment Variables**.

### Connect GitHub for auto-deploy

1. Import the repository in the [Vercel dashboard](https://vercel.com/new).
2. Vercel will auto-detect Vite settings (`build`: `npm run build`, `output`: `dist`).
3. Add EmailJS environment variables if using the contact form.
4. Every push to `main` will trigger a new deployment.

---

## Customization

Update portfolio content in these locations:

| File | Purpose |
|------|---------|
| `src/constants/index.js` | Experience, testimonials, stats, social links |
| `src/sections/Hero.jsx` | Name and hero copy |
| `src/sections/Contact.jsx` | Contact section details |
| `public/images/` | Profile, logo, and asset images |
| `index.html` | Page title and meta tags |

---

## Project Structure

```
portfolio-website-/
├── public/          # Static assets and 3D models
├── src/
│   ├── components/  # Reusable UI and 3D components
│   ├── sections/    # Page sections (Hero, Contact, etc.)
│   ├── constants/   # Site content and configuration
│   └── main.jsx     # Application entry point
├── .env.example     # Environment variable template
├── vite.config.js   # Vite configuration
└── package.json
```

---

## Attribution

This project is based on the [3D Portfolio tutorial](https://github.com/adrianhajdin/3d-portfolio) by [JavaScript Mastery](https://www.youtube.com/@javascriptmastery/videos). Customized and deployed for personal use.

---

## License

This project is for personal portfolio use. Refer to the original repository for licensing details on the base template.
