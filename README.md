# HerRise Ethiopia website

Official website of HerRise Ethiopia, a student-led initiative empowering girls to learn, lead and rise.
Built with React + Vite (JavaScript, plain CSS) and hosted on Vercel. No backend and no login.

## Features
- Home: hero, introduction with animated counters, "Four ways we help her rise", vision / mission / values, team cards, founders
- About: vision, mission, core values, what we do, team structure, future goals
- Teams: 8 team cards and a detail page per team (responsibilities, leader, members)
- Opportunities and Contact (phone, email, location, social links, Google Form)
- Light / dark theme, 3D tilt cards, scroll animations, responsive layout

## Run locally
    npm install
    npm run dev

## Deploy (Vercel)
Import the repository on vercel.com. Vite is detected automatically (build `npm run build`, output `dist`).

## Edit content
All text, names, links and contact details live in `src/data.js`.
Photos: `public/team/<team>-lead.jpg`, `public/team/<team>-m1.jpg`, `public/founders/*.jpg`. Missing photos show initials.

## Structure
    src/components   shared UI (Nav, Footer, Intro, TeamCards, Founders, ui helpers)
    src/pages        Home, About, Teams, Team, Opportunities, Contact
    src/data.js      content   |   src/styles.css   theme and animations
