// Hash router and control wiring. Routes:
//   #/                          home (query: q, region, sort)
//   #/country/<code>            one country
//   #/indicator/<id>            one indicator, ranked
//   #/compare?a=<code>&b=<code> two countries head to head
//   #/about                     sources & methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { COUNTRIES } from './data.js';
import { countryByCode, indicatorById, searchCountries, sortCountries } from './logic.js';
import { aboutView, compareView, countryCards, countryView, homeView, indicatorView, missingView } from './views.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  return { path, params: new URLSearchParams(query) };
}

function homeList(params) {
  let list = searchCountries(params.get('q') || '');
  const region = params.get('region');
  if (region) list = list.filter((c) => c.region === region);
  const sort = params.get('sort') || 'population';
  return sortCountries(list, sort, sort === 'name' ? 'asc' : 'desc');
}

function wireHome(params) {
  const input = document.getElementById('q');
  const results = document.getElementById('results');
  if (input && results) {
    input.addEventListener('input', () => {
      const next = new URLSearchParams(params);
      next.set('q', input.value);
      results.innerHTML = countryCards(homeList(next));
    });
  }
  const sort = document.getElementById('sort');
  if (sort) {
    sort.addEventListener('change', () => {
      const next = new URLSearchParams(params);
      next.set('sort', sort.value);
      location.hash = `#/?${next.toString()}`;
    });
  }
}

function wireCountry(country) {
  const select = document.getElementById('cmp-with');
  const go = document.getElementById('cmp-go');
  if (select && go) {
    const update = () => { go.href = `#/compare?a=${country.code}&b=${select.value}`; };
    select.addEventListener('change', update);
    update();
  }
}

function wireCompare(a, b) {
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  const go = () => { location.hash = `#/compare?a=${selA.value}&b=${selB.value}`; };
  if (selA) selA.addEventListener('change', go);
  if (selB) selB.addEventListener('change', go);
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  const countryMatch = path.match(/^\/country\/([^/]+)$/);
  const indicatorMatch = path.match(/^\/indicator\/([^/]+)$/);
  if (countryMatch) {
    const country = countryByCode(decodeURIComponent(countryMatch[1]));
    document.title = `${country ? country.name : 'Not found'} | National Statistics`;
    app.innerHTML = country ? countryView(country) : missingView('country');
    if (country) wireCountry(country);
  } else if (indicatorMatch) {
    const indicator = indicatorById(decodeURIComponent(indicatorMatch[1]));
    document.title = `${indicator ? indicator.name : 'Not found'} | National Statistics`;
    app.innerHTML = indicator ? indicatorView(indicator) : missingView('indicator');
  } else if (path === '/compare') {
    let a = countryByCode(params.get('a') || 'usa') || COUNTRIES[0];
    let b = countryByCode(params.get('b') || 'chn') || COUNTRIES[1];
    if (a.code === b.code) b = COUNTRIES.find((c) => c.code !== a.code);
    document.title = `${a.name} vs ${b.name} | National Statistics`;
    app.innerHTML = compareView(a, b);
    wireCompare(a, b);
  } else if (path === '/about') {
    document.title = 'Sources & methods | National Statistics';
    app.innerHTML = aboutView();
  } else {
    document.title = 'National Statistics — Countries in Numbers';
    app.innerHTML = homeView({
      q: params.get('q') || '',
      region: params.get('region') || '',
      sort: params.get('sort') || 'population',
      list: homeList(params),
    });
    wireHome(params);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
