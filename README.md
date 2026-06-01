# Adarsh Nautiyal Portfolio

A modern AI developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- Responsive dark-mode portfolio with futuristic UI
- GitHub REST API integration to fetch repositories dynamically
- Featured AI project showcase cards
- Animated particles, scroll progress, and page transitions
- Contact form powered by EmailJS
- Professional recruiter-friendly layout

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from the example:

```bash
copy .env.example .env
```

3. Add your EmailJS values to `.env`:

- `VITE_GITHUB_USERNAME` (default: `adarshnautiyal`)
- `VITE_GITHUB_TOKEN` (optional, improves API rate limits)
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Deployment

This project is ready for deployment to platforms like Vercel, Netlify, or GitHub Pages.

## Notes

- Replace `/resume.pdf` with your professional resume file in the `public/` folder.
- If you prefer not to use EmailJS, the contact form can be adapted to any serverless email service.

## Project Structure

- `src/App.jsx` — Main page layout and sections
- `src/components/` — Reusable interface components
- `src/utils/github.js` — GitHub API utility
- `src/styles/index.css` — Tailwind base and custom theme styles
