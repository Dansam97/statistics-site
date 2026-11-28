// main.js — hash routing and control wiring for Japan in Numbers.
// The views are pure HTML strings from views.js; this file swaps them into <main> as the
// hash changes and attaches the Regions comparison and Explorer controls afterwards.

import {
  overviewView, populationView, economyView, labourView, healthView,
  educationView, regionsView, explorerView, comparePrefectures, explorerFigure,
} from './views.js';

const ROUTES = {
  overview: overviewView,
  population: populationView,
  economy: economyView,
  labour: labourView,
  health: healthView,
  education: educationView,
  regions: regionsView,
  explorer: explorerView,
};

function routeFromHash() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  return Object.hasOwn(ROUTES, name) ? name : 'overview';
}

function wireRegions() {
  const a = document.getElementById('pref-a');
  const b = document.getElementById('pref-b');
  const out = document.getElementById('compare-out');
  const update = () => { out.innerHTML = comparePrefectures(a.value, b.value); };
  a.addEventListener('change', update);
  b.addEventListener('change', update);
}

function wireExplorer() {
  const series = document.getElementById('exp-series');
  const range = document.getElementById('exp-range');
  const out = document.getElementById('explorer-out');
  const update = () => { out.innerHTML = explorerFigure(series.value, range.value); };
  series.addEventListener('change', update);
  range.addEventListener('change', update);
}

function render() {
  const route = routeFromHash();
  document.getElementById('view').innerHTML = ROUTES[route]();
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });
  if (route === 'regions') wireRegions();
  if (route === 'explorer') wireExplorer();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
