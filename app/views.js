// views.js — one render function per section of Japan in Numbers.
// Each returns the HTML for <main>; main.js routes between them and wires the controls
// on the Regions and Explorer views after they are on the page.

import {
  HEADLINES, POPULATION_TREND, PYRAMID_2020, AGE_SHARES, VITAL_EVENTS,
  GDP_TREND, REAL_GROWTH, CPI_TREND, TRADE, UNEMPLOYMENT, LABOUR_CARDS,
  LIFE_EXPECTANCY, HEALTH_CARDS, PISA_2022, EDUCATION_CARDS, PREFECTURES,
  EXPLORER_SERIES,
} from './data.js';
import { lineChart, signedBars, pairedBars, pyramid, shareBar, scoreBars } from './charts.js';

function pageHead(kicker, title, intro) {
  return `<div class="page-head"><p class="kicker">${kicker}</p><h1>${title}</h1><p class="intro">${intro}</p></div>`;
}

function statGrid(cards) {
  return `<div class="stat-grid">${cards.map((c) => `
    <article class="stat-card">
      <p class="stat-label">${c.label}</p>
      <p class="stat-value">${c.value}</p>
      <p class="stat-note">${c.note}</p>
      <p class="stat-source">${c.source}</p>
    </article>`).join('')}</div>`;
}

function chartCard(title, unit, chartHtml, source, note = '') {
  return `<section class="card chart-card">
    <div class="card-head"><h2>${title}</h2><p class="unit">${unit}</p></div>
    ${chartHtml}
    ${note ? `<p class="chart-note">${note}</p>` : ''}
    <p class="source">Source: ${source}</p>
  </section>`;
}

const SECTIONS = [
  { route: 'population', title: 'Population', blurb: 'A shrinking, ageing country: the 2020 census pyramid, births and deaths, and the trend since 1970.' },
  { route: 'economy', title: 'Economy', blurb: 'The world’s fourth-largest economy: GDP, growth, prices and trade, charted over two decades.' },
  { route: 'labour', title: 'Labour', blurb: 'Unemployment at 2.5%, a labour force of 69 million, and what a month’s work pays.' },
  { route: 'health', title: 'Health', blurb: 'The longest lives on earth: life expectancy, doctors, beds and health spending.' },
  { route: 'education', title: 'Education', blurb: 'Top-of-the-class PISA scores and near-universal schooling, from the official surveys.' },
  { route: 'regions', title: 'Regions', blurb: '47 prefectures, one giant capital: compare any two prefectures side by side.' },
  { route: 'explorer', title: 'Data Explorer', blurb: 'Pick an indicator and a period and read the whole series — chart, summary and table.' },
];

export function overviewView() {
  return `
  <section class="hero">
    <p class="kicker">National statistics · Japan</p>
    <h1>Japan, in eight numbers</h1>
    <p class="intro">The headline figures of the world’s fourth-largest economy and its oldest
    society — every one drawn from an official source and labelled with it.</p>
  </section>
  ${statGrid(HEADLINES)}
  ${chartCard(POPULATION_TREND.title, POPULATION_TREND.unit,
    lineChart({ series: [{ label: 'Population', colour: '#2e5f8a', points: POPULATION_TREND.points }], decimals: 1 }),
    POPULATION_TREND.source,
    'Population peaked at 128.1 million in 2010 and has fallen every year since; the 2024 estimate is 123.8 million.')}
  <section class="card">
    <div class="card-head"><h2>Explore the sections</h2></div>
    <div class="link-grid">${SECTIONS.map((s) => `
      <a class="link-card" href="#/${s.route}"><h3>${s.title}</h3><p>${s.blurb}</p><span class="go">Open the section →</span></a>`).join('')}
    </div>
  </section>`;
}

export function populationView() {
  return pageHead('Population', 'An older, smaller Japan',
    'Japan’s population peaked in 2010. Fewer births than deaths every year since 2007, and the ' +
    'world’s highest share of people aged 65 and over, are reshaping the country — the charts below ' +
    'are the shape of that change.') +
  chartCard('Population pyramid, 2020 census', 'thousand people by five-year age group',
    pyramid(PYRAMID_2020), 'Population Census 2020, Statistics Bureau of Japan',
    'The pyramid is widest at ages 45–49 and 70–74 — the children of the two baby booms — and narrowest at the base: only 721,000 babies were born in 2024.') +
  `<div class="two-col">
    ${chartCard(VITAL_EVENTS.title, VITAL_EVENTS.unit,
      pairedBars({ years: VITAL_EVENTS.years, a: VITAL_EVENTS.births, b: VITAL_EVENTS.deaths, aLabel: 'Births', bLabel: 'Deaths', aColour: '#4c7fb8', bColour: '#c73e2e' }),
      VITAL_EVENTS.source, 'Deaths have outnumbered births since 2007; in 2024 the gap was about 898,000 people.')}
    ${chartCard('Who is how old, 2024', 'share of the population',
      shareBar(AGE_SHARES.groups), AGE_SHARES.source,
      'Nearly three in ten people in Japan are 65 or older; about one in nine is a child.')}
  </div>` +
  statGrid([
    { label: 'Births', value: '720,988', note: 'babies born in 2024, a record low', source: 'Vital Statistics, MHLW, 2024' },
    { label: 'Deaths', value: '1,618,684', note: 'deaths in 2024, a record high', source: 'Vital Statistics, MHLW, 2024' },
    { label: 'Fertility rate', value: '1.15', note: 'children per woman', source: 'Vital Statistics, MHLW, 2024' },
    { label: 'Centenarians', value: '95,119', note: 'people aged 100 and over', source: 'MHLW, September 2024' },
  ]);
}

export function economyView() {
  return pageHead('Economy', 'A $4.2 trillion economy, gently reflating',
    'Japan is the world’s fourth-largest economy. A weak yen has shrunk it in dollar terms since ' +
    '2021, while at home prices have risen faster in the last three years than in the previous thirty.') +
  `<div class="two-col">
    ${chartCard(GDP_TREND.title, GDP_TREND.unit,
      lineChart({ series: [{ label: 'GDP', colour: '#2e5f8a', points: GDP_TREND.points }], decimals: 2 }),
      GDP_TREND.source, 'In yen, GDP reached a record ¥597 trillion in 2023; the dollar fall is the exchange rate, not output.')}
    ${chartCard(REAL_GROWTH.title, REAL_GROWTH.unit,
      signedBars({ years: REAL_GROWTH.years, values: REAL_GROWTH.values }),
      REAL_GROWTH.source, 'The 2020 contraction of 4.2% was the pandemic year; growth has been positive, if modest, since.')}
  </div>
  <div class="two-col">
    ${chartCard(CPI_TREND.title, CPI_TREND.unit,
      lineChart({ series: [{ label: 'CPI inflation', colour: '#c73e2e', points: CPI_TREND.points }], decimals: 1 }),
      CPI_TREND.source, 'Inflation of 3.2% in 2023 was the fastest since 1981, driven by food and energy import prices.')}
    ${chartCard(TRADE.title, TRADE.unit,
      pairedBars({ years: TRADE.years, a: TRADE.exports, b: TRADE.imports, aLabel: 'Exports', bLabel: 'Imports', decimals: 1 }),
      TRADE.source, 'Exports passed ¥100 trillion for the first time in 2023, led by cars and semiconductors.')}
  </div>` +
  statGrid([
    { label: 'GDP in yen', value: '¥597 tn', note: 'nominal, calendar 2023', source: 'Cabinet Office, 2023' },
    { label: 'Current account', value: '+¥29.3 tn', note: 'surplus, a record high', source: 'Ministry of Finance, 2024' },
    { label: 'Public debt', value: '255 %', note: 'gross government debt to GDP', source: 'IMF, 2023' },
    { label: 'Policy interest rate', value: '0.5 %', note: 'Bank of Japan, raised Jan 2025', source: 'Bank of Japan, 2025' },
  ]);
}

export function labourView() {
  return pageHead('Labour', 'Almost everyone who wants a job has one',
    'Unemployment has sat between 2.4% and 2.8% for a decade, employers report more openings than ' +
    'applicants, and a shrinking working-age population keeps the market tight.') +
  chartCard(UNEMPLOYMENT.title, UNEMPLOYMENT.unit,
    lineChart({ series: [{ label: 'Unemployment', colour: '#2e5f8a', points: UNEMPLOYMENT.points }], decimals: 1 }),
    UNEMPLOYMENT.source,
    'The rate peaked at 5.5% in 2009 after the financial crisis and has ground steadily down since.') +
  statGrid(LABOUR_CARDS);
}

export function healthView() {
  return pageHead('Health', 'The longest lives in the world',
    'A Japanese girl born in 2023 can expect to live 87.1 years, a boy 81.1 — the product of universal ' +
    'health insurance, diet, and the densest hospital system in the developed world.') +
  chartCard(LIFE_EXPECTANCY.title, LIFE_EXPECTANCY.unit,
    lineChart({
      series: [
        { label: 'Both sexes', colour: '#2e5f8a', points: LIFE_EXPECTANCY.years.map((y, i) => [y, LIFE_EXPECTANCY.both[i]]) },
        { label: 'Women', colour: '#c73e2e', points: LIFE_EXPECTANCY.years.map((y, i) => [y, LIFE_EXPECTANCY.female[i]]) },
        { label: 'Men', colour: '#4c7fb8', points: LIFE_EXPECTANCY.years.map((y, i) => [y, LIFE_EXPECTANCY.male[i]]) },
      ],
      decimals: 1,
    }),
    LIFE_EXPECTANCY.source,
    'Life expectancy dipped in 2021–2023 with the pandemic and ageing of the population, after a record 84.6 years in 2020.') +
  statGrid(HEALTH_CARDS);
}

export function educationView() {
  return pageHead('Education', 'Quietly top of the class',
    'Japanese 15-year-olds outscore every other large country in the OECD’s PISA tests, two thirds of ' +
    'young adults hold a tertiary qualification, and schooling is effectively universal to age 18.') +
  chartCard(PISA_2022.title, PISA_2022.unit,
    scoreBars(PISA_2022.rows), PISA_2022.source,
    'Japan ranked 1st in mathematics and science among OECD countries in PISA 2022, and 2nd in reading.') +
  statGrid(EDUCATION_CARDS);
}

function prefectureOptions(selected) {
  return PREFECTURES.map((p) => `<option value="${p.name}"${p.name === selected ? ' selected' : ''}>${p.name}</option>`).join('');
}

export function comparePrefectures(nameA, nameB) {
  const a = PREFECTURES.find((p) => p.name === nameA) ?? PREFECTURES[0];
  const b = PREFECTURES.find((p) => p.name === nameB) ?? PREFECTURES[1];
  const row = (label, va, vb, format) => `
    <tr><th>${label}</th><td>${format(va)}</td><td>${format(vb)}</td></tr>`;
  const pop = (v) => `${(v / 1000).toFixed(2)} M`;
  const num = (v) => v.toLocaleString('en-US');
  const bigger = a.population >= b.population ? a : b;
  const ratio = (Math.max(a.population, b.population) / Math.min(a.population, b.population)).toFixed(1);
  return `<table class="compare-table">
    <thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead>
    <tbody>
      ${row('Capital', a.capital, b.capital, (v) => v)}
      ${row('Population, 2023', a.population * 1000, b.population * 1000, (v) => (v / 1e6).toFixed(2) + ' M')}
      ${row('Density, people per km²', a.density, b.density, num)}
    </tbody></table>
    <p class="chart-note">${bigger.name} has ${ratio}× the population of ${bigger === a ? b.name : a.name}. ${pop(a.population)} people live in ${a.name}; ${pop(b.population)} in ${b.name}.</p>`;
}

export function regionsView() {
  const maxPop = Math.max(...PREFECTURES.map((p) => p.population));
  return pageHead('Regions', 'One country, 47 prefectures',
    'A third of Japan lives in the greater Tokyo area. The table ranks the sixteen prefectures this ' +
    'site profiles; the comparison tool below puts any two of them side by side.') +
  `<section class="card">
    <div class="card-head"><h2>Compare two prefectures</h2></div>
    <div class="controls">
      <label>First prefecture <select id="pref-a">${prefectureOptions('Tokyo')}</select></label>
      <label>Second prefecture <select id="pref-b">${prefectureOptions('Tottori')}</select></label>
    </div>
    <div id="compare-out">${comparePrefectures('Tokyo', 'Tottori')}</div>
    <p class="source">Source: Population estimates, Statistics Bureau of Japan, October 2023</p>
  </section>
  <section class="card">
    <div class="card-head"><h2>Prefectures by population</h2><p class="unit">thousand people, Oct 2023</p></div>
    <table class="data-table"><thead><tr><th>Prefecture</th><th>Capital</th><th class="num">Population</th><th class="num">Density /km²</th><th class="bar-cell">Share of Tokyo</th></tr></thead>
    <tbody>${[...PREFECTURES].sort((x, y) => y.population - x.population).map((p) => `
      <tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toLocaleString('en-US')}k</td>
      <td class="num">${p.density.toLocaleString('en-US')}</td>
      <td class="bar-cell"><span class="mini-bar" style="width:${Math.max(2, (p.population / maxPop) * 100)}%"></span></td></tr>`).join('')}
    </tbody></table>
    <p class="source">Source: Population estimates, Statistics Bureau of Japan, October 2023</p>
  </section>`;
}

const RANGES = [
  { id: 'all', label: 'All years', from: -Infinity },
  { id: 'since2000', label: 'Since 2000', from: 2000 },
  { id: 'since2010', label: 'Since 2010', from: 2010 },
];

export function explorerFigure(seriesId, rangeId) {
  const s = EXPLORER_SERIES.find((x) => x.id === seriesId) ?? EXPLORER_SERIES[0];
  const r = RANGES.find((x) => x.id === rangeId) ?? RANGES[0];
  const pts = s.points.filter((p) => p[0] >= r.from);
  const values = pts.map((p) => p[1]);
  const first = pts[0], last = pts[pts.length - 1];
  const change = last[1] - first[1];
  const changePct = first[1] !== 0 ? (change / Math.abs(first[1])) * 100 : 0;
  const chart = lineChart({ series: [{ label: s.label, colour: '#2e5f8a', points: pts }], decimals: s.decimals });
  const table = `<table class="data-table"><thead><tr><th>Year</th><th class="num">${s.label}</th></tr></thead>
    <tbody>${pts.map((p) => `<tr><td>${p[0]}</td><td class="num">${p[1].toFixed(s.decimals)}</td></tr>`).join('')}</tbody></table>`;
  return `<div class="card-head"><h2>${s.label}</h2><p class="unit">${s.unit}</p></div>
    ${chart}
    <div class="summary-strip">
      <span><strong>Latest</strong> ${last[1].toFixed(s.decimals)} (${last[0]})</span>
      <span><strong>Change in period</strong> ${change >= 0 ? '+' : ''}${change.toFixed(s.decimals)} (${changePct >= 0 ? '+' : ''}${changePct.toFixed(1)}%)</span>
      <span><strong>Highest</strong> ${Math.max(...values).toFixed(s.decimals)}</span>
      <span><strong>Lowest</strong> ${Math.min(...values).toFixed(s.decimals)}</span>
    </div>
    ${table}
    <p class="source">Source: ${s.source}</p>`;
}

export function explorerView() {
  return pageHead('Data Explorer', 'Read a whole series at a time',
    'Choose an indicator and a period: the chart, the summary and the full table of values update ' +
    'together. Every series is an official one, with its source named under the table.') +
  `<section class="card">
    <div class="controls">
      <label>Indicator <select id="exp-series">${EXPLORER_SERIES.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')}</select></label>
      <label>Period <select id="exp-range">${RANGES.map((r) => `<option value="${r.id}">${r.label}</option>`).join('')}</select></label>
    </div>
    <div id="explorer-out">${explorerFigure('population', 'all')}</div>
  </section>`;
}
