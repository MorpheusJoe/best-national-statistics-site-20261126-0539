// HTML for every page, built from the dataset. Every value is escaped
// before it goes into the page, and every figure carries its source and
// year from the indicator metadata.

import { CHECKED, COUNTRIES, INDICATORS, WORLD } from './data.js';
import {
  categories, formatExact, formatValue, indicatorById, rankOf, rankedCountries,
  regions, vsWorldPhrase, compareRows,
} from './logic.js';
import { barChart, vsWorldBars } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const ind = (id) => indicatorById(id);
const srcLine = (indicator) => `${escape(indicator.source)} · ${escape(indicator.year)}`;

export function countryCards(list) {
  if (list.length === 0) return '<p class="empty">No country matches. <a href="#/">Clear the search</a>.</p>';
  const cards = list
    .map((c) => `<a class="card" href="#/country/${c.code}">
  <span class="card-name">${escape(c.name)}</span>
  <span class="card-sub">${escape(c.capital)} · ${escape(c.region)}</span>
  <span class="card-big">${formatValue(ind('population'), c.values.population)}</span>
  <span class="card-stats"><span>GDP/person <b>${formatValue(ind('gdpPerCapita'), c.values.gdpPerCapita)}</b></span><span>Life exp. <b>${formatValue(ind('lifeExpectancy'), c.values.lifeExpectancy)} yrs</b></span></span>
</a>`)
    .join('');
  return `<div class="cards">${cards}</div>`;
}

export function homeView(state) {
  const regionChips = ['All regions', ...regions()]
    .map((r) => {
      const active = (state.region || 'All regions') === r;
      const href = r === 'All regions' ? '#/' : `#/?region=${encodeURIComponent(r)}`;
      return `<a class="chip${active ? ' chip-on' : ''}" href="${href}">${escape(r)}</a>`;
    })
    .join('');
  const sortOptions = [
    ['population', 'Population'],
    ['gdp', 'GDP'],
    ['gdpPerCapita', 'GDP per person'],
    ['lifeExpectancy', 'Life expectancy'],
    ['landArea', 'Land area'],
    ['name', 'Name A–Z'],
  ]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${label}</option>`)
    .join('');
  const indicatorIndex = categories()
    .map((cat) => `<div class="ind-group"><h3>${escape(cat)}</h3>${INDICATORS.filter((i) => i.category === cat)
      .map((i) => `<a href="#/indicator/${i.id}">${escape(i.name)}</a>`)
      .join('')}</div>`)
    .join('');
  return `<section class="hero">
  <h1>Countries in numbers</h1>
  <p class="lede">National statistics for ${COUNTRIES.length} countries across ${INDICATORS.length} indicators — every figure with its source and year, checked ${CHECKED}.</p>
  <div class="world-strip">
    <div><span class="ws-num">${formatValue(ind('population'), WORLD.population)}</span><span class="ws-lab">people in the world (UN, 2023)</span></div>
    <div><span class="ws-num">${formatValue(ind('gdp'), WORLD.gdp)}</span><span class="ws-lab">world GDP (World Bank, 2024)</span></div>
    <div><span class="ws-num">${formatValue(ind('lifeExpectancy'), WORLD.lifeExpectancy)} yrs</span><span class="ws-lab">world life expectancy (2023)</span></div>
    <div><span class="ws-num">${formatValue(ind('internetUsers'), WORLD.internetUsers)}</span><span class="ws-lab">of humanity online (ITU, 2024)</span></div>
  </div>
</section>
<section class="controls">
  <input id="q" type="search" placeholder="Search a country, capital or region…" value="${escape(state.q || '')}" aria-label="Search countries">
  <label class="sort-lab">Sort by <select id="sort">${sortOptions}</select></label>
  <div class="chips">${regionChips}</div>
</section>
<div id="results">${countryCards(state.list)}</div>
<section class="ind-index">
  <h2>Browse by indicator</h2>
  <div class="ind-groups">${indicatorIndex}</div>
</section>`;
}

function keyFigures(country) {
  const keys = ['population', 'gdp', 'gdpPerCapita', 'lifeExpectancy'];
  return `<div class="keyfigs">${keys
    .map((id) => {
      const i = ind(id);
      return `<div class="keyfig"><span class="kf-num">${formatValue(i, country.values[id])}</span><span class="kf-lab">${escape(i.name)} · ${escape(i.year)}</span></div>`;
    })
    .join('')}</div>`;
}

function indicatorRow(country, indicator) {
  const value = country.values[indicator.id];
  return `<div class="ind-row">
  <div class="ind-head">
    <a class="ind-name" href="#/indicator/${indicator.id}">${escape(indicator.name)}</a>
    <span class="ind-val">${formatExact(indicator, value)} <span class="ind-unit">${escape(indicator.unit)}</span></span>
    <span class="ind-rank">#${rankOf(country, indicator.id)} of ${COUNTRIES.length}</span>
  </div>
  ${vsWorldBars(country.name, value, formatValue(indicator, value), WORLD[indicator.id], formatValue(indicator, WORLD[indicator.id]))}
  <p class="ind-meta">${escape(indicator.blurb)} ${vsWorldPhrase(indicator, value)}. <span class="src">${srcLine(indicator)}</span></p>
</div>`;
}

export function countryView(country) {
  const sections = categories()
    .map((cat) => `<section class="cat"><h2>${escape(cat)}</h2>${INDICATORS.filter((i) => i.category === cat)
      .map((i) => indicatorRow(country, i))
      .join('')}</section>`)
    .join('');
  const others = COUNTRIES.filter((c) => c.code !== country.code)
    .map((c) => `<option value="${c.code}">${escape(c.name)}</option>`)
    .join('');
  return `<p class="crumb"><a href="#/">← All countries</a></p>
<h1>${escape(country.name)}</h1>
<p class="sub">${escape(country.capital)} · ${escape(country.region)}</p>
<p class="summary">${escape(country.summary)}</p>
${keyFigures(country)}
${sections}
<section class="compare-box">
  <h2>Compare ${escape(country.name)} with…</h2>
  <select id="cmp-with" aria-label="Country to compare with">${others}</select>
  <a class="btn" id="cmp-go" href="#/compare?a=${country.code}&b=usa">Compare</a>
</section>`;
}

export function indicatorView(indicator) {
  const rows = rankedCountries(indicator.id).map((c) => ({
    label: c.name,
    value: c.values[indicator.id],
    display: formatValue(indicator, c.values[indicator.id]),
    href: `#/country/${c.code}`,
  }));
  rows.push({ label: 'World', value: WORLD[indicator.id], display: formatValue(indicator, WORLD[indicator.id]), highlight: true });
  rows.sort((a, b) => (indicator.lowerBetter ? a.value - b.value : b.value - a.value));
  const table = rankedCountries(indicator.id)
    .map((c, n) => `<tr><td>${n + 1}</td><td><a href="#/country/${c.code}">${escape(c.name)}</a></td><td class="num">${formatExact(indicator, c.values[indicator.id])}</td><td>${vsWorldPhrase(indicator, c.values[indicator.id])}</td></tr>`)
    .join('');
  return `<p class="crumb"><a href="#/">← All countries</a></p>
<h1>${escape(indicator.name)}</h1>
<p class="sub">${escape(indicator.category)} · ${escape(indicator.unit)}</p>
<p class="summary">${escape(indicator.blurb)}</p>
<p class="src-line">Source: ${srcLine(indicator)} · World figure: ${formatExact(indicator, WORLD[indicator.id])}</p>
${barChart(rows)}
<table class="rank-table"><thead><tr><th>#</th><th>Country</th><th class="num">Figure</th><th>Against the world</th></tr></thead><tbody>${table}</tbody></table>`;
}

function gapText(row, a, b) {
  if (!row.leader) return 'level';
  const lead = row.leader.code === a.code ? a : b;
  const other = row.leader.code === a.code ? b : a;
  const lv = row.leader.code === a.code ? row.av : row.bv;
  const ov = row.leader.code === a.code ? row.bv : row.av;
  if (ov <= 0 || lv <= 0) {
    const diff = Math.abs(lv - ov).toFixed(row.indicator.decimals);
    const word = row.indicator.lowerBetter ? 'lower' : 'higher';
    return `${lead.name} ${diff} ${row.indicator.unit.startsWith('%') ? 'pts' : row.indicator.unit} ${word}`;
  }
  const r = lv / ov;
  const word = row.indicator.lowerBetter ? 'lower' : 'higher';
  return r >= 1.5 ? `${lead.name} ${r.toFixed(1)}× ${other.name}` : `${lead.name} ${Math.abs(Math.round((r - 1) * 100))}% ${word}`;
}

export function compareView(a, b) {
  const opts = (sel) => COUNTRIES.map((c) => `<option value="${c.code}"${c.code === sel ? ' selected' : ''}>${escape(c.name)}</option>`).join('');
  const rows = compareRows(a, b)
    .map((row) => `<tr>
  <td><a href="#/indicator/${row.indicator.id}">${escape(row.indicator.name)}</a><span class="cmp-unit">${escape(row.indicator.unit)} · ${escape(row.indicator.year)}</span></td>
  <td class="num${row.leader && row.leader.code === a.code ? ' lead' : ''}">${formatExact(row.indicator, row.av)}</td>
  <td class="num${row.leader && row.leader.code === b.code ? ' lead' : ''}">${formatExact(row.indicator, row.bv)}</td>
  <td class="gap">${escape(gapText(row, a, b))}</td>
</tr>`)
    .join('');
  const winsA = compareRows(a, b).filter((r) => r.leader && r.leader.code === a.code).length;
  const winsB = compareRows(a, b).filter((r) => r.leader && r.leader.code === b.code).length;
  return `<p class="crumb"><a href="#/">← All countries</a></p>
<h1>Compare countries</h1>
<div class="cmp-pickers">
  <select id="cmp-a" aria-label="First country">${opts(a.code)}</select>
  <span class="cmp-vs">vs</span>
  <select id="cmp-b" aria-label="Second country">${opts(b.code)}</select>
  <a class="btn" href="#/compare?a=${b.code}&b=${a.code}">Swap</a>
</div>
<p class="summary"><a href="#/country/${a.code}">${escape(a.name)}</a> leads on ${winsA} of ${INDICATORS.length} indicators; <a href="#/country/${b.code}">${escape(b.name)}</a> leads on ${winsB}. “Leads” means higher, except unemployment and CO₂ per person, where lower is better.</p>
<table class="cmp-table"><thead><tr><th>Indicator</th><th class="num">${escape(a.name)}</th><th class="num">${escape(b.name)}</th><th>Gap</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function aboutView() {
  const rows = INDICATORS.map(
    (i) => `<tr><td>${escape(i.name)}</td><td>${escape(i.unit)}</td><td>${escape(i.source)}</td><td>${escape(i.year)}</td><td>${escape(i.blurb)}</td></tr>`,
  ).join('');
  return `<p class="crumb"><a href="#/">← All countries</a></p>
<h1>Sources &amp; methods</h1>
<p class="summary">Every figure on this site is a published statistic, shown with its source and year. Figures were checked against the sources on ${CHECKED}. Nothing is estimated here except population density, which is computed from the population and land-area figures shown.</p>
<h2>Where the numbers come from</h2>
<table class="src-table"><thead><tr><th>Indicator</th><th>Unit</th><th>Source</th><th>Year</th><th>What it means</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Notes</h2>
<ul class="notes">
  <li>France’s population is metropolitan France, as the UN lists it; its GDP per person uses the IMF’s population basis.</li>
  <li>The world GDP total is the World Bank’s 2024 figure; country GDP figures are the IMF’s October 2026 estimates for 2024. Both put world output at about $111 trillion.</li>
  <li>Adult literacy years differ by country: the latest UNESCO figure available for each, between 2019 and 2023.</li>
  <li>China’s unemployment figure is the surveyed urban rate; other countries use ILO modelled estimates.</li>
  <li>Rankings cover only the ${COUNTRIES.length} countries on this site, not the whole world.</li>
  <li>The site works fully offline: all data is in its own files and no page loads anything from the network.</li>
</ul>`;
}

export function missingView(what) {
  return `<h1>Not found</h1><p>There is no ${escape(what)} at this address. <a href="#/">See all countries</a>.</p>`;
}
