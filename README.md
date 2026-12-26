# Anup Tiwari — Personal Full Stack Developer Portfolio

My portfolio site, built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

![Portfolio home page](docs/home.png)

## Features

- Dark and light themes, remembered between visits
- Project, skills, experience and certification sections driven by one data file
- Resume view that can be printed
- Contact form that opens the visitor's email app with the message filled in

## Run it locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npx vite preview --port 4173
```


## Editing the content

Personal details, projects, skills and certifications are in [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
