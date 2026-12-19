# Buğra Yanılmaz's Portfolio

A personal portfolio website showcasing my software projects, professional experience, education, and travel photography.

## Features

- About page with experience, education, and contact links.
- Project showcase with descriptions, technologies, and live demos.
- Career and education timeline.
- Travel photo timeline.
- Writing section with a post list panel and Markdown posts.
- Responsive layout with sidebar navigation and, on phones, a glass menu that opens upwards (from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass), MIT).
- 404 page for unknown routes.
- Lazy-loaded images.

## Tech Stack

React 19, React Router 7, React Icons, and CSS. Development and builds use Create React App (`react-scripts`).

## Run Locally

Requires Node.js 20 or later and npm (`.nvmrc` specifies Node 22).

```bash
git clone https://github.com/bugrayanlmz/bugrayanlmz_portfolio.git
cd bugrayanlmz_portfolio
npm install
npm start
```

Open [localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
```

Static files are generated in `build/`. When deploying, configure a fallback to `index.html` for client-side routes. A Netlify redirect rule is included in [public/_redirects](public/_redirects).

## Customize

Update page content in [src/components](src/components), menu and social links in [src/data/navigation.js](src/data/navigation.js), projects in [src/data/projects.js](src/data/projects.js) (each project's `slug` becomes its URL, e.g. `/projects/autohelper-car-assistant`), blog posts in [src/posts](src/posts) as Markdown files registered in [src/data/posts.js](src/data/posts.js) (posts marked `draft: true` only show up locally), and styles in [src/App.css](src/App.css). Store images in `public/images/`.

Resize phone photos before adding them (long edge ~1600px, roughly 200–500 KB each). On macOS:

```bash
sips -Z 1600 -s formatOptions 65 photo.jpg --out public/images/photo.jpg
```
