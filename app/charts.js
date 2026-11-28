// Bar charts as plain HTML/CSS: no library, no canvas, so they print and
// screenshot crisply and cost almost nothing to load.

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// A ranked horizontal bar chart. rows: [{label, value, display, href?,
// highlight?}]. Negative values draw left from a zero line.
export function barChart(rows) {
  const values = rows.map((r) => r.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const zeroPct = ((0 - min) / span) * 100;
  const body = rows
    .map((r) => {
      const widthPct = (Math.abs(r.value) / span) * 100;
      const leftPct = r.value < 0 ? zeroPct - widthPct : zeroPct;
      const label = r.href ? `<a href="${r.href}">${escape(r.label)}</a>` : escape(r.label);
      return `<div class="bar-row${r.highlight ? ' bar-hi' : ''}">
  <span class="bar-label">${label}</span>
  <span class="bar-track"><span class="bar-fill${r.value < 0 ? ' bar-neg' : ''}" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></span>${min < 0 ? `<span class="bar-zero" style="left:${zeroPct.toFixed(1)}%"></span>` : ''}</span>
  <span class="bar-value">${escape(r.display)}</span>
</div>`;
    })
    .join('');
  return `<div class="chart">${body}</div>`;
}

// Two bars, a country against the world, for country-page indicator rows.
export function vsWorldBars(countryName, countryValue, countryDisplay, worldValue, worldDisplay) {
  const max = Math.max(Math.abs(countryValue), Math.abs(worldValue)) || 1;
  const cw = ((Math.abs(countryValue) / max) * 100).toFixed(1);
  const ww = ((Math.abs(worldValue) / max) * 100).toFixed(1);
  return `<div class="vs">
  <div class="vs-row"><span class="vs-name">${escape(countryName)}</span><span class="vs-track"><span class="vs-fill vs-country" style="width:${cw}%"></span></span><span class="vs-num">${escape(countryDisplay)}</span></div>
  <div class="vs-row"><span class="vs-name">World</span><span class="vs-track"><span class="vs-fill vs-world" style="width:${ww}%"></span></span><span class="vs-num">${escape(worldDisplay)}</span></div>
</div>`;
}
