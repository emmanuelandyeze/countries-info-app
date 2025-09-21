# Country Info App

**A mobile-responsive Next.js 15 application that fetches and displays country information from the Rest Countries API.**

This project was built as part of a React/Next.js assessment.

---

## Features

* Mobile-first, responsive UI
* Server-side data fetching (Next.js App Router) with revalidation caching
* Client-side search/filtering (name, language, capital, continent)
* Clean, componentized structure (`CountryList`, `CountryCard`, `SearchBar`)

---

## Tech stack

* Next.js 15 (App Router)
* React 18
* Tailwind CSS
* Fetch API (server-side)

---

## API

This app consumes the Rest Countries API endpoint:

```
https://restcountries.com/v3.1/all?status=true&fields=languages,capital,area,population,continents,currencies,name
```

The response is normalized server-side and passed to client components for rendering and interactivity.

---

## Getting started

### Prerequisites

* Node.js 18+ (recommended)
* npm or yarn

### Install

1. Clone the repository

```bash
git clone <repo-url>
cd country-info-app
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Start the dev server

```bash
npm run dev
# or
yarn dev
```

Open `http://localhost:3000` to view the app.

---

## Scripts

* `dev` — run Next.js dev server
* `build` — build for production
* `start` — start production server

Example in `package.json`:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

---

## Contact

Built by Emmanuel Andy Eze for the Country Info (React.js) assessment. For questions or changes, reply in the PR or contact the author.
