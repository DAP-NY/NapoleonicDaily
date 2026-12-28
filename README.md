# Napoleonic Daily

Napoleonic Daily is a small web app that shows you a random fact about Napoleon Bonaparte and his era. Each fact comes with a title, a short write-up and, where available, a related image, on a marble background with typefaces chosen to suit the period.

Refresh the page to get another fact. The collection currently has over 100, covering:

- Napoleon himself, from Corsica to Saint Helena
- Battles and campaigns such as Austerlitz, Trafalgar and Waterloo
- His marshals, family, allies and rivals
- Key events, everyday life and oddities of the era

Some of the stories are popular legends, and most of those are described that way in the text.

<img width="2510" height="1251" alt="image" src="https://github.com/user-attachments/assets/ae05c2b9-e51c-49bb-acb1-417c8d001fab" />

## How it works

```
Angular app (port 4200)  →  Node/Express API (port 8080)  →  SQLite database
```

When the page loads, the app asks the API for a random fact and displays it. The API picks from whatever is in the database, so new facts appear without any code changes.

**This repository contains only the Angular app.** The API and database are kept separately and are not published here, so the app won't show any facts until you run a compatible API (see below).

## Tech stack

- **Frontend:** Angular 16, TypeScript, SCSS, RxJS
- **Backend (separate):** Node.js, Express, SQLite
- **Tests:** Karma and Jasmine

## Getting started

You'll need [Node.js](https://nodejs.org/) 18 (18.10 or later) and npm. Running the tests also requires Google Chrome.

```bash
git clone https://github.com/DAP-NY/NapoleonicDaily.git
cd NapoleonicDaily
npm install
npm start
```

With an API running on port 8080, open <http://localhost:4200>.

### API

The app expects `GET http://localhost:8080/randomFact` to return an array containing one fact:

```json
[
  {
    "FACT_ID": 1,
    "FACT_TITLE": "A short title",
    "CONTENT": "<p>The fact, as HTML.</p>",
    "IMAGE_LINKS": "https://example.com/image.jpg"
  }
]
```

The API must allow cross-origin requests from `http://localhost:4200`. Its address is set in `src/app/services/facts.service.ts`.

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app locally and reloads on changes |
| `npm run build` | Builds the app into `dist/` |
| `npm test` | Runs the unit tests |

## Project structure

```
src/
├── app/
│   ├── header/     Site banner
│   ├── main/       Fact display
│   ├── footer/     Footer component (not currently shown)
│   └── services/   API calls
├── assets/         Banner and background images
└── index.html      Page shell and web fonts
```



