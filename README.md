# Make the Best National Statistics Site

![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dansam97/statistics-site/rank.svg)
![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dansam97/statistics-site/reward.svg)

My entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539): **Japan in Numbers**, an original national statistics site for Japan that runs entirely from its own static files — no network requests, no build step, on desktop and on a phone.

## What the site holds

- **Overview** — Japan in eight headline numbers (population 123.8 M, life expectancy 84.0 years, GDP $4.21 tn, unemployment 2.5%, 29.3% aged 65+), each with its source and year, plus the population trend since 1970.
- **Population** — the full 2020 census pyramid by five-year age group and sex, births against deaths 2015–2024, and the age shares of a country where nearly three in ten people are 65 or older.
- **Economy** — GDP in dollars and yen, real growth, CPI inflation and exports/imports, charted over two decades.
- **Labour** — the unemployment trend since 2010, a 69.3 M labour force, and average monthly earnings of ¥329,859.
- **Health** — life expectancy by sex since 1990, doctors, hospital beds and health spending.
- **Education** — PISA 2022 scores against the OECD average, tertiary attainment and progression rates.
- **Regions** — sixteen prefectures ranked by population, with a tool that compares any two side by side.
- **Data Explorer** — pick an indicator (population, GDP, life expectancy, unemployment, inflation) and a period; the chart, summary and full table of values update together.

Every figure carries its source and year beside it: Statistics Bureau of Japan, Cabinet Office, MHLW, Ministry of Finance, World Bank and OECD.

## How it is built

- `app/` — the site itself: `index.html` (shell, navigation, footer), `style.css` (the whole design), `data.js` (every published figure, with its source), `charts.js` (dependency-free SVG charts: lines, bars, pyramid), `views.js` (one render function per section) and `main.js` (hash routing and the working controls).
- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`, the kit's copy, unchanged.
- `screenshots/` — four real renders of the site: the overview (cover), the population pyramid, the data explorer, and the overview at a phone's size.

Run the site locally with any static file server rooted at `app/`, and build the hand-in with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Built on [make.fun](https://make.fun) — referral code: p62m1pd8
