// The dataset: 16 countries x 15 indicators. Every figure is a published
// statistic with its source and year (see INDICATORS); nothing is estimated
// here except population density, which is computed from the population and
// land-area figures in this file. Figures checked against the sources on
// 2026-11-28. France's population is metropolitan France, as the UN lists it.

export const CHECKED = '2026-11-28';

export const INDICATORS = [
  { id: 'population', name: 'Population', category: 'People', unit: 'people', source: 'UN World Population Prospects 2024', year: '2023', decimals: 0, blurb: 'Mid-year estimate of all residents.' },
  { id: 'populationGrowth', name: 'Population change', category: 'People', unit: '% a year', source: 'UN World Population Prospects 2024', year: '2022–23', decimals: 2, blurb: 'Change in total population from 2022 to 2023.' },
  { id: 'fertility', name: 'Fertility rate', category: 'People', unit: 'births per woman', source: 'UN World Population Prospects 2024', year: '2023', decimals: 2, blurb: 'Average children a woman would have at current rates. Replacement level is about 2.1.' },
  { id: 'urbanShare', name: 'Living in cities', category: 'People', unit: '% of population', source: 'UN via World Bank WDI', year: '2023', decimals: 1, blurb: 'Share of people living in urban areas.' },
  { id: 'gdp', name: 'GDP', category: 'Economy', unit: 'US$ million', source: 'IMF World Economic Outlook, Oct 2026', year: '2024', decimals: 0, blurb: 'Gross domestic product at market exchange rates.' },
  { id: 'gdpPerCapita', name: 'GDP per person', category: 'Economy', unit: 'US$', source: 'IMF World Economic Outlook, Oct 2026', year: '2024', decimals: 0, blurb: 'GDP divided by population: average output per person.' },
  { id: 'gdpGrowth', name: 'GDP growth', category: 'Economy', unit: '% a year', source: 'IMF World Economic Outlook, Oct 2026', year: '2024', decimals: 2, blurb: 'Real growth of GDP, inflation removed.' },
  { id: 'unemployment', name: 'Unemployment', category: 'Economy', unit: '% of labour force', source: 'ILO modelled estimates', year: '2024', decimals: 1, lowerBetter: true, blurb: 'People without work who are looking for it. Lower is better.' },
  { id: 'lifeExpectancy', name: 'Life expectancy', category: 'Health & Education', unit: 'years', source: 'World Bank WDI', year: '2023', decimals: 1, blurb: 'Years a newborn would live if today’s death rates stayed the same.' },
  { id: 'literacy', name: 'Adult literacy', category: 'Health & Education', unit: '% of adults 15+', source: 'UNESCO UIS via World Bank WDI', year: 'latest, 2019–23', decimals: 1, blurb: 'Adults who can read and write a short, simple statement.' },
  { id: 'landArea', name: 'Land area', category: 'Land & Environment', unit: 'km²', source: 'CIA World Factbook', year: '2024', decimals: 0, blurb: 'Land only, inland water excluded.' },
  { id: 'density', name: 'Population density', category: 'Land & Environment', unit: 'people per km²', source: 'Computed: UN population ÷ Factbook land area', year: '2023', decimals: 1, blurb: 'People per square kilometre of land.' },
  { id: 'forestShare', name: 'Forest cover', category: 'Land & Environment', unit: '% of land area', source: 'FAO via World Bank WDI', year: '2022', decimals: 1, blurb: 'Share of land covered by forest.' },
  { id: 'co2PerCapita', name: 'CO₂ per person', category: 'Land & Environment', unit: 'tonnes a year', source: 'Global Carbon Budget', year: '2023', decimals: 1, lowerBetter: true, blurb: 'Fossil CO₂ emissions per person. Lower is better.' },
  { id: 'internetUsers', name: 'Internet users', category: 'Connectivity', unit: '% of population', source: 'ITU', year: '2023', decimals: 1, blurb: 'People who used the internet in the last three months.' },
];

export const WORLD = {
  population: 8091734930,
  populationGrowth: 0.88,
  fertility: 2.25,
  urbanShare: 57.3,
  gdp: 111326370,
  gdpPerCapita: 13759,
  gdpGrowth: 3.3,
  unemployment: 5.0,
  lifeExpectancy: 73.3,
  literacy: 87.7,
  landArea: 148940000,
  density: 54.3,
  forestShare: 31.0,
  co2PerCapita: 4.7,
  internetUsers: 68.0,
};

export const COUNTRIES = [
  {
    code: 'usa', name: 'United States', capital: 'Washington, D.C.', region: 'North America',
    summary: 'The world’s largest economy and third most populous country.',
    values: { population: 343477335, populationGrowth: 0.57, fertility: 1.62, urbanShare: 80.0, gdp: 29381025, gdpPerCapita: 86417, gdpGrowth: 2.95, unemployment: 4.0, lifeExpectancy: 78.4, literacy: 99.0, landArea: 9147593, density: 37.5, forestShare: 33.9, co2PerCapita: 13.8, internetUsers: 93.1 },
  },
  {
    code: 'chn', name: 'China', capital: 'Beijing', region: 'East Asia',
    summary: 'Second-largest economy; its population began shrinking in 2022.',
    values: { population: 1422584933, populationGrowth: -0.18, fertility: 1.00, urbanShare: 66.2, gdp: 18928994, gdpPerCapita: 13441, gdpGrowth: 5.00, unemployment: 5.1, lifeExpectancy: 78.0, literacy: 97.2, landArea: 9326410, density: 152.5, forestShare: 23.4, co2PerCapita: 8.0, internetUsers: 77.5 },
  },
  {
    code: 'ind', name: 'India', capital: 'New Delhi', region: 'South Asia',
    summary: 'Most populous country since 2023 and the fastest-growing major economy.',
    values: { population: 1438069596, populationGrowth: 0.89, fertility: 1.96, urbanShare: 36.2, gdp: 3759774, gdpPerCapita: 2591, gdpGrowth: 7.19, unemployment: 4.2, lifeExpectancy: 72.0, literacy: 76.3, landArea: 2973190, density: 483.7, forestShare: 24.5, co2PerCapita: 2.1, internetUsers: 55.3 },
  },
  {
    code: 'jpn', name: 'Japan', capital: 'Tokyo', region: 'East Asia',
    summary: 'The longest-lived major nation; its population has fallen since 2010.',
    values: { population: 124370947, populationGrowth: -0.50, fertility: 1.20, urbanShare: 92.0, gdp: 4207630, gdpPerCapita: 33963, gdpGrowth: 0.07, unemployment: 2.5, lifeExpectancy: 84.0, literacy: 99.0, landArea: 364555, density: 341.2, forestShare: 68.4, co2PerCapita: 8.5, internetUsers: 87.0 },
  },
  {
    code: 'deu', name: 'Germany', capital: 'Berlin', region: 'Europe',
    summary: 'Europe’s largest economy and the most populous EU member state.',
    values: { population: 84548231, populationGrowth: 0.55, fertility: 1.35, urbanShare: 77.3, gdp: 4746909, gdpPerCapita: 56838, gdpGrowth: 0.01, unemployment: 3.4, lifeExpectancy: 81.0, literacy: 99.0, landArea: 348672, density: 242.5, forestShare: 32.7, co2PerCapita: 6.7, internetUsers: 93.5 },
  },
  {
    code: 'gbr', name: 'United Kingdom', capital: 'London', region: 'Europe',
    summary: 'A services-led economy centred on London, with four constituent countries.',
    values: { population: 68682962, populationGrowth: 0.74, fertility: 1.44, urbanShare: 83.9, gdp: 3713618, gdpPerCapita: 53602, gdpGrowth: 1.11, unemployment: 4.3, lifeExpectancy: 81.2, literacy: 99.0, landArea: 241930, density: 283.9, forestShare: 13.3, co2PerCapita: 5.3, internetUsers: 97.0 },
  },
  {
    code: 'fra', name: 'France', capital: 'Paris', region: 'Europe',
    summary: 'The largest country in the European Union by land area.',
    values: { population: 66438822, populationGrowth: 0.24, fertility: 1.64, urbanShare: 81.6, gdp: 3177843, gdpPerCapita: 46298, gdpGrowth: 1.43, unemployment: 7.4, lifeExpectancy: 82.8, literacy: 99.0, landArea: 547557, density: 121.3, forestShare: 31.5, co2PerCapita: 4.9, internetUsers: 86.8 },
  },
  {
    code: 'bra', name: 'Brazil', capital: 'Brasília', region: 'South America',
    summary: 'South America’s giant, holding most of the Amazon rainforest.',
    values: { population: 211140729, populationGrowth: 0.40, fertility: 1.62, urbanShare: 87.8, gdp: 2185822, gdpPerCapita: 10282, gdpGrowth: 3.42, unemployment: 6.6, lifeExpectancy: 75.8, literacy: 94.7, landArea: 8358140, density: 25.3, forestShare: 59.4, co2PerCapita: 2.2, internetUsers: 84.2 },
  },
  {
    code: 'can', name: 'Canada', capital: 'Ottawa', region: 'North America',
    summary: 'Second-largest country by land; most people live near the US border.',
    values: { population: 39299105, populationGrowth: 1.23, fertility: 1.26, urbanShare: 81.6, gdp: 2270076, gdpPerCapita: 55209, gdpGrowth: 2.05, unemployment: 6.4, lifeExpectancy: 81.6, literacy: 99.0, landArea: 8965588, density: 4.4, forestShare: 38.7, co2PerCapita: 14.3, internetUsers: 94.3 },
  },
  {
    code: 'aus', name: 'Australia', capital: 'Canberra', region: 'Oceania',
    summary: 'A continent-country; most people live on the south-east coast.',
    values: { population: 26451124, populationGrowth: 0.95, fertility: 1.50, urbanShare: 86.6, gdp: 1799014, gdpPerCapita: 65685, gdpGrowth: 1.02, unemployment: 4.0, lifeExpectancy: 83.1, literacy: 99.0, landArea: 7682300, density: 3.4, forestShare: 17.4, co2PerCapita: 14.9, internetUsers: 96.2 },
  },
  {
    code: 'kor', name: 'South Korea', capital: 'Seoul', region: 'East Asia',
    summary: 'The lowest fertility rate in the world; an export-driven economy.',
    values: { population: 51748739, populationGrowth: -0.07, fertility: 0.72, urbanShare: 81.4, gdp: 1880777, gdpPerCapita: 36343, gdpGrowth: 2.19, unemployment: 2.8, lifeExpectancy: 83.4, literacy: 98.8, landArea: 97230, density: 532.2, forestShare: 64.3, co2PerCapita: 12.3, internetUsers: 97.4 },
  },
  {
    code: 'idn', name: 'Indonesia', capital: 'Jakarta', region: 'Southeast Asia',
    summary: 'The world’s largest archipelago nation and fourth most populous country.',
    values: { population: 281190067, populationGrowth: 0.85, fertility: 2.15, urbanShare: 58.6, gdp: 1396302, gdpPerCapita: 4958, gdpGrowth: 5.03, unemployment: 4.9, lifeExpectancy: 71.1, literacy: 96.0, landArea: 1811569, density: 155.2, forestShare: 51.2, co2PerCapita: 2.5, internetUsers: 69.2 },
  },
  {
    code: 'nga', name: 'Nigeria', capital: 'Abuja', region: 'Africa',
    summary: 'Africa’s most populous country, with the youngest population in this set.',
    values: { population: 227882945, populationGrowth: 2.12, fertility: 4.48, urbanShare: 54.2, gdp: 252109, gdpPerCapita: 1084, gdpGrowth: 4.07, unemployment: 4.3, lifeExpectancy: 54.5, literacy: 63.2, landArea: 910770, density: 250.2, forestShare: 23.9, co2PerCapita: 0.6, internetUsers: 35.0 },
  },
  {
    code: 'mex', name: 'Mexico', capital: 'Mexico City', region: 'North America',
    summary: 'The largest Spanish-speaking country; a manufacturing hub next to the US.',
    values: { population: 129739759, populationGrowth: 0.88, fertility: 1.91, urbanShare: 81.8, gdp: 1834644, gdpPerCapita: 13870, gdpGrowth: 1.46, unemployment: 2.7, lifeExpectancy: 75.1, literacy: 95.3, landArea: 1943945, density: 66.7, forestShare: 33.3, co2PerCapita: 3.6, internetUsers: 81.2 },
  },
  {
    code: 'esp', name: 'Spain', capital: 'Madrid', region: 'Europe',
    summary: 'Among the world’s longest-lived nations, with fast recent growth.',
    values: { population: 47911579, populationGrowth: 0.17, fertility: 1.12, urbanShare: 81.6, gdp: 1729759, gdpPerCapita: 35209, gdpGrowth: 3.67, unemployment: 11.3, lifeExpectancy: 83.9, literacy: 98.6, landArea: 498800, density: 96.1, forestShare: 36.9, co2PerCapita: 5.0, internetUsers: 94.5 },
  },
  {
    code: 'ita', name: 'Italy', capital: 'Rome', region: 'Europe',
    summary: 'Europe’s oldest population; famed for food, design and manufacturing.',
    values: { population: 59499453, populationGrowth: -0.20, fertility: 1.20, urbanShare: 71.7, gdp: 2382717, gdpPerCapita: 40405, gdpGrowth: 0.78, unemployment: 6.5, lifeExpectancy: 83.4, literacy: 99.2, landArea: 294140, density: 202.3, forestShare: 31.9, co2PerCapita: 5.4, internetUsers: 87.7 },
  },
];
