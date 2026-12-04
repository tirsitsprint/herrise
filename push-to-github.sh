#!/usr/bin/env bash
# Builds a clean, feature-by-feature git history and pushes it to GitHub.
# Run from the project folder:  bash push-to-github.sh
set -e
REPO="https://github.com/tirsitsprint/herrise.git"
cd "$(dirname "$0")"
if [ -z "$(git config user.email)" ] && [ -z "$GIT_AUTHOR_EMAIL" ]; then
  echo "Set your identity first (use the email of your GitHub account):"
  echo '  git config --global user.name "Your Name"'
  echo '  git config --global user.email "you@example.com"'; exit 1; fi
if git rev-parse HEAD >/dev/null 2>&1; then echo "History already exists. Just run: git push -u origin main"; exit 0; fi
git init -q; git symbolic-ref HEAD refs/heads/main
c(){ m="$1"; shift; git add -- "$@"; git commit -q -m "$m"; echo "done: $m"; }
c "chore: scaffold Vite + React project and Vercel config" package.json package-lock.json vite.config.js index.html .gitignore vercel.json
c "feat: add brand logo and hero imagery" public/logo.jpg public/img
c "feat: add team member photos" public/team
c "feat: add founder photos" public/founders
c "feat: add site content (teams, values, founders, contact details)" src/data.js
c "feat: add base theme, typography, dark mode and animations" src/styles.css
c "feat: add shared UI helpers (reveal, avatar, logo, stars, page header)" src/components/ui.jsx src/useRoute.js
c "feat: add navigation bar with theme toggle" src/components/Nav.jsx
c "feat: add footer with social links" src/components/Footer.jsx
c "feat: add introduction section with animated counters" src/components/Intro.jsx
c "feat: add team cards grid and founders section" src/components/TeamCards.jsx src/components/Founders.jsx
c "feat: add home page" src/pages/Home.jsx
c "feat: add about page" src/pages/About.jsx
c "feat: add teams overview and team detail pages" src/pages/Teams.jsx src/pages/Team.jsx
c "feat: add opportunities page" src/pages/Opportunities.jsx
c "feat: add contact page with phone, email, socials and registration form link" src/pages/Contact.jsx
c "feat: wire app routing, theme and entry point" src/App.jsx src/main.jsx
c "docs: add README with features, setup and deployment" README.md
git add -A; git diff --cached --quiet || git commit -q -m "chore: add remaining project files"
echo "Commits created: $(git rev-list --count HEAD)"
if [ -z "$SKIP_PUSH" ]; then
  git remote add origin "$REPO" 2>/dev/null || git remote set-url origin "$REPO"
  git pull origin main --allow-unrelated-histories --no-edit >/dev/null 2>&1 || true
  git push -u origin main
fi
