// Pure computations over the dataset: formatting, searching, sorting,
// ranking and comparing. No DOM here; views.js renders what this returns.

import { COUNTRIES, INDICATORS, WORLD } from './data.js';

export const indicatorById = (id) => INDICATORS.find((i) => i.id === id);
export const countryByCode = (code) => COUNTRIES.find((c) => c.code === code);
export const regions = () => [...new Set(COUNTRIES.map((c) => c.region))];
export const categories = () => [...new Set(INDICATORS.map((i) => i.category))];

const withCommas = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// A figure as a reader should see it: big counts shortened, money in
// trillions or billions, everything else at the indicator's own precision.
export function formatValue(indicator, value) {
  if (value === undefined || value === null) return '—';
  if (indicator.id === 'population') {
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)} billion`;
    return `${(value / 1e6).toFixed(1)} million`;
  }
  if (indicator.id === 'gdp') {
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)} trillion`;
    return `$${withCommas(value / 1000)} billion`;
  }
  if (indicator.id === 'gdpPerCapita') return `$${withCommas(value)}`;
  if (indicator.id === 'landArea') return `${withCommas(value)} km²`;
  const text = Number(value).toFixed(indicator.decimals);
  return indicator.unit.startsWith('%') ? `${text}%` : text;
}

// The exact figure, for detail rows where the short form would hide it.
export function formatExact(indicator, value) {
  if (indicator.id === 'population' || indicator.id === 'landArea') return withCommas(value);
  if (indicator.id === 'gdp') return `$${withCommas(value)} million`;
  return formatValue(indicator, value);
}

export function searchCountries(query) {
  const q = query.trim().toLowerCase();
  if (!q) return COUNTRIES;
  return COUNTRIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q) || c.region.toLowerCase().includes(q),
  );
}

export function sortCountries(list, key, dir = 'desc') {
  const sign = dir === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    if (key === 'name') return sign * a.name.localeCompare(b.name);
    return sign * ((a.values[key] ?? 0) - (b.values[key] ?? 0));
  });
}

// Rank among the 16 countries, 1 = best (highest, or lowest where the
// indicator says lower is better).
export function rankOf(country, indicatorId) {
  const indicator = indicatorById(indicatorId);
  const sorted = sortCountries(COUNTRIES, indicatorId, indicator.lowerBetter ? 'asc' : 'desc');
  return sorted.findIndex((c) => c.code === country.code) + 1;
}

export function rankedCountries(indicatorId) {
  const indicator = indicatorById(indicatorId);
  return sortCountries(COUNTRIES, indicatorId, indicator.lowerBetter ? 'asc' : 'desc');
}

// How a country's figure stands against the world figure, as a short phrase.
export function vsWorldPhrase(indicator, value) {
  const world = WORLD[indicator.id];
  if (world === undefined) return '';
  if (value <= 0 || world <= 0) {
    const diff = value - world;
    const pts = Math.abs(diff).toFixed(indicator.decimals);
    if (Math.abs(diff) < 0.005) return 'level with the world figure';
    return `${pts} points ${diff > 0 ? 'above' : 'below'} the world figure`;
  }
  const ratio = value / world;
  if (ratio >= 1.05) return `${ratio.toFixed(1)}× the world figure`;
  if (ratio <= 0.95) return `${Math.round(ratio * 100)}% of the world figure`;
  return 'close to the world figure';
}

// One row per indicator for the head-to-head page: both values, who leads,
// and by how much.
export function compareRows(a, b) {
  return INDICATORS.map((indicator) => {
    const av = a.values[indicator.id];
    const bv = b.values[indicator.id];
    const leader = av === bv ? null : (indicator.lowerBetter ? av < bv : av > bv) ? a : b;
    const ratio = bv === 0 ? null : av / bv;
    return { indicator, av, bv, leader, ratio };
  });
}
