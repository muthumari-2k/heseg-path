# HESEG PATH – Home Tuition Website

React + Vite + Tailwind CSS single-page website for HESEG PATH (Baby Nagar, Velachery, Chennai).

## 1. Run locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # production build into /dist
npm run preview   # preview the production build
```

## 2. Add your logo

Copy your logo file to:

```
src/assets/heseg-path-logo.png
```

The site picks it up automatically (navbar and footer). Until then, a text-based logo is shown.
On the dark footer, use a logo with a transparent background that is readable on navy.

## 3. Change contact details

Edit `src/data/site.js` (phone, WhatsApp number, address, Google Maps link).
WhatsApp number format is country code + number with no symbols, for example `917639188856`.

To show a real map, replace the map placeholder block in `src/components/Contact.jsx`
with a Google Maps embed `<iframe>` (Google Maps > Share > Embed a map).

## 4. Push to GitHub

1. Create an empty repository on https://github.com/new (for example `heseg-path`). Do not add a README there.
2. In the project folder run:

```bash
git init
git add .
git commit -m "Initial HESEG PATH website"
git branch -M main
git remote add origin https://github.com/<your-username>/heseg-path.git
git push -u origin main
```

## 5. Deploy on Vercel

1. Sign in at https://vercel.com with your GitHub account.
2. Click **Add New > Project** and import the `heseg-path` repository.
3. Vercel detects Vite automatically (Build command `npm run build`, Output directory `dist`). Click **Deploy**.
4. Your site goes live at a `*.vercel.app` address. Every `git push` to `main` redeploys it.
5. Custom domain: **Project > Settings > Domains**, add your domain and follow the DNS steps.

## Project structure

```
src/
  assets/        logo goes here
  components/    Navbar, Hero, About, Classes, WhyChoose, Approach, Schedule, Contact, Footer
  data/site.js   brand details, WhatsApp helper, class/board/subject lists
```
