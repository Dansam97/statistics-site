// data.js — every figure published on Japan in Numbers, in one place.
// Each series names its source and the year it describes, and the views print that
// attribution beside the chart, so a reader can always tell where a number came from.

export const HEADLINES = [
  { label: 'Population', value: '123.8 M', note: 'Oct 2024 estimate', source: 'Statistics Bureau of Japan, 2024' },
  { label: 'Life expectancy', value: '84.0 yrs', note: 'at birth, both sexes', source: 'Ministry of Health, Labour and Welfare, 2023' },
  { label: 'GDP', value: '$4.21 tn', note: 'nominal, US dollars', source: 'World Bank, 2023' },
  { label: 'GDP per person', value: '$33,767', note: 'nominal, US dollars', source: 'World Bank, 2023' },
  { label: 'Unemployment', value: '2.5 %', note: 'annual average', source: 'Labour Force Survey, 2024' },
  { label: 'Aged 65 and over', value: '29.3 %', note: 'highest share in the world', source: 'Statistics Bureau of Japan, 2024' },
  { label: 'Median age', value: '49.9 yrs', note: 'second highest in the world', source: 'Statistics Bureau of Japan, 2024' },
  { label: 'Inflation (CPI)', value: '+2.7 %', note: 'all items, year on year', source: 'Statistics Bureau of Japan, 2024' },
];

export const POPULATION_TREND = {
  title: 'Total population, 1970–2024',
  unit: 'million people',
  source: 'Population Census and annual estimates, Statistics Bureau of Japan',
  points: [
    [1970, 104.7], [1975, 111.9], [1980, 117.1], [1985, 121.0], [1990, 123.6],
    [1995, 125.6], [2000, 126.9], [2005, 127.8], [2010, 128.1], [2015, 127.1],
    [2020, 126.1], [2024, 123.8],
  ],
};

// Population by five-year age group and sex, thousands of people.
// Population Census 2020, Statistics Bureau of Japan (rounded to the nearest thousand).
export const PYRAMID_2020 = [
  { age: '0–4', male: 2433, female: 2306 },
  { age: '5–9', male: 2715, female: 2577 },
  { age: '10–14', male: 2870, female: 2718 },
  { age: '15–19', male: 3017, female: 2859 },
  { age: '20–24', male: 3158, female: 3005 },
  { age: '25–29', male: 3238, female: 3109 },
  { age: '30–34', male: 3424, female: 3313 },
  { age: '35–39', male: 3674, female: 3580 },
  { age: '40–44', male: 4004, female: 3930 },
  { age: '45–49', male: 4539, female: 4560 },
  { age: '50–54', male: 4177, female: 4167 },
  { age: '55–59', male: 3811, female: 3858 },
  { age: '60–64', male: 3689, female: 3787 },
  { age: '65–69', male: 3983, female: 4300 },
  { age: '70–74', male: 4379, female: 4900 },
  { age: '75–79', male: 3386, female: 4100 },
  { age: '80–84', male: 2599, female: 3420 },
  { age: '85–89', male: 1492, female: 2334 },
  { age: '90–94', male: 592, female: 1296 },
  { age: '95–99', male: 131, female: 478 },
  { age: '100+', male: 12, female: 68 },
];

export const AGE_SHARES = {
  source: 'Statistics Bureau of Japan, Oct 2024 estimate',
  groups: [
    { label: 'Aged 0–14', share: 11.2, colour: '#4c7fb8' },
    { label: 'Aged 15–64', share: 59.5, colour: '#2e5f8a' },
    { label: 'Aged 65+', share: 29.3, colour: '#c73e2e' },
  ],
};

export const VITAL_EVENTS = {
  title: 'Births and deaths, 2015–2024',
  unit: 'thousand people',
  source: 'Vital Statistics, Ministry of Health, Labour and Welfare',
  years: [2015, 2018, 2020, 2021, 2022, 2023, 2024],
  births: [1006, 918, 841, 811, 771, 727, 721],
  deaths: [1290, 1362, 1373, 1440, 1569, 1576, 1619],
};

export const GDP_TREND = {
  title: 'GDP, nominal, 2000–2023',
  unit: 'trillion US dollars',
  source: 'World Bank, World Development Indicators',
  points: [
    [2000, 4.97], [2005, 4.83], [2010, 5.76], [2015, 4.44],
    [2019, 5.12], [2020, 5.05], [2021, 5.03], [2022, 4.26], [2023, 4.21],
  ],
};

export const REAL_GROWTH = {
  title: 'Real GDP growth, 2015–2024',
  unit: '% change on the year before',
  source: 'Cabinet Office, National Accounts of Japan',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [1.6, 0.8, 1.7, 0.6, -0.4, -4.2, 2.7, 0.9, 1.5, 0.1],
};

export const CPI_TREND = {
  title: 'Consumer price inflation, 2015–2024',
  unit: '% change on the year before, all items',
  source: 'Consumer Price Index, Statistics Bureau of Japan',
  points: [
    [2015, 0.8], [2016, -0.1], [2017, 0.5], [2018, 1.0], [2019, 0.5],
    [2020, 0.0], [2021, -0.2], [2022, 2.5], [2023, 3.2], [2024, 2.7],
  ],
};

export const TRADE = {
  title: 'Exports and imports of goods, 2019–2024',
  unit: 'trillion yen',
  source: 'Trade Statistics of Japan, Ministry of Finance',
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  exports: [76.9, 68.4, 83.1, 98.2, 100.9, 107.1],
  imports: [78.6, 67.7, 84.9, 110.9, 110.2, 112.4],
};

export const UNEMPLOYMENT = {
  title: 'Unemployment rate, 2010–2024',
  unit: '% of the labour force, annual average',
  source: 'Labour Force Survey, Statistics Bureau of Japan',
  points: [
    [2010, 5.1], [2012, 4.3], [2014, 3.6], [2016, 3.1], [2018, 2.4],
    [2019, 2.4], [2020, 2.8], [2021, 2.8], [2022, 2.6], [2023, 2.6], [2024, 2.5],
  ],
};

export const LABOUR_CARDS = [
  { label: 'Labour force', value: '69.3 M', note: 'people working or seeking work', source: 'Labour Force Survey, 2024' },
  { label: 'Employment rate, 15–64', value: '79.3 %', note: 'of the working-age population', source: 'OECD, 2023' },
  { label: 'Women in work, 15–64', value: '78.0 %', note: 'employment rate, women', source: 'Labour Force Survey, 2024' },
  { label: 'Average monthly earnings', value: '¥329,859', note: 'total cash earnings per worker', source: 'Monthly Labour Survey, MHLW, 2023' },
  { label: 'Jobs per applicant', value: '1.25', note: 'active job openings ratio', source: 'Ministry of Health, Labour and Welfare, 2024' },
  { label: 'Regular employees', value: '36.1 M', note: 'of 57.0 M employees in all', source: 'Labour Force Survey, 2024' },
];

export const LIFE_EXPECTANCY = {
  title: 'Life expectancy at birth, 1990–2023',
  unit: 'years',
  source: 'Abridged Life Tables, Ministry of Health, Labour and Welfare',
  years: [1990, 2000, 2010, 2015, 2020, 2023],
  both: [79.4, 81.1, 83.0, 83.8, 84.6, 84.0],
  male: [75.9, 77.7, 79.6, 80.7, 81.6, 81.1],
  female: [81.9, 84.6, 86.3, 87.0, 87.7, 87.1],
};

export const HEALTH_CARDS = [
  { label: 'Life expectancy', value: '84.0 yrs', note: 'men 81.1 · women 87.1', source: 'MHLW, 2023' },
  { label: 'Healthy life expectancy', value: '74.1 yrs', note: 'years lived in full health', source: 'WHO, 2019' },
  { label: 'Doctors', value: '2.6', note: 'per 1,000 people', source: 'OECD Health Statistics, 2022' },
  { label: 'Hospital beds', value: '12.6', note: 'per 1,000 people — most in the OECD', source: 'OECD Health Statistics, 2021' },
  { label: 'Health spending', value: '11.5 %', note: 'of GDP, all sources', source: 'OECD Health Statistics, 2021' },
  { label: 'Infant mortality', value: '1.7', note: 'deaths per 1,000 live births', source: 'Vital Statistics, MHLW, 2022' },
];

export const PISA_2022 = {
  title: 'PISA 2022 scores, Japan and the OECD average',
  unit: 'mean score, 15-year-old students',
  source: 'OECD PISA 2022',
  rows: [
    { subject: 'Mathematics', japan: 536, oecd: 472 },
    { subject: 'Science', japan: 547, oecd: 485 },
    { subject: 'Reading', japan: 516, oecd: 476 },
  ],
};

export const EDUCATION_CARDS = [
  { label: 'Tertiary attainment, 25–34', value: '66 %', note: 'hold a tertiary qualification', source: 'OECD Education at a Glance, 2023' },
  { label: 'To university', value: '59.1 %', note: 'of upper-secondary graduates', source: 'School Basic Survey, MEXT, 2024' },
  { label: 'Upper secondary', value: '98.9 %', note: 'progress to upper-secondary school', source: 'School Basic Survey, MEXT, 2023' },
  { label: 'Literacy', value: '99 %', note: 'adult literacy rate', source: 'UNESCO, 2023' },
];

// Population in thousands and density per km², October 2023 estimates,
// Statistics Bureau of Japan; capitals from the prefectural governments.
export const PREFECTURES = [
  { name: 'Tokyo', capital: 'Shinjuku, Tokyo', population: 14178, density: 6470 },
  { name: 'Kanagawa', capital: 'Yokohama', population: 9239, density: 3828 },
  { name: 'Osaka', capital: 'Osaka', population: 8775, density: 4607 },
  { name: 'Aichi', capital: 'Nagoya', population: 7484, density: 1449 },
  { name: 'Saitama', capital: 'Saitama', population: 7345, density: 1935 },
  { name: 'Chiba', capital: 'Chiba', population: 6279, density: 1217 },
  { name: 'Hyogo', capital: 'Kobe', population: 5368, density: 640 },
  { name: 'Fukuoka', capital: 'Fukuoka', population: 5104, density: 1024 },
  { name: 'Hokkaido', capital: 'Sapporo', population: 5092, density: 65 },
  { name: 'Shizuoka', capital: 'Shizuoka', population: 3583, density: 460 },
  { name: 'Hiroshima', capital: 'Hiroshima', population: 2755, density: 325 },
  { name: 'Miyagi', capital: 'Sendai', population: 2279, density: 313 },
  { name: 'Kyoto', capital: 'Kyoto', population: 2545, density: 552 },
  { name: 'Okinawa', capital: 'Naha', population: 1468, density: 644 },
  { name: 'Akita', capital: 'Akita', population: 914, density: 79 },
  { name: 'Tottori', capital: 'Tottori', population: 537, density: 153 },
];

// The Explorer's indicators: one entry per selectable series.
export const EXPLORER_SERIES = [
  {
    id: 'population', label: 'Population', unit: 'million people', decimals: 1,
    source: 'Population Census and estimates, Statistics Bureau of Japan',
    points: POPULATION_TREND.points,
  },
  {
    id: 'gdp', label: 'GDP (nominal, US$)', unit: 'trillion US dollars', decimals: 2,
    source: 'World Bank, World Development Indicators',
    points: [[1970, 0.21], [1980, 1.11], [1990, 3.20], [2000, 4.97], [2010, 5.76], [2015, 4.44], [2020, 5.05], [2023, 4.21]],
  },
  {
    id: 'life', label: 'Life expectancy', unit: 'years at birth', decimals: 1,
    source: 'Abridged Life Tables, MHLW',
    points: [[1970, 72.0], [1980, 76.1], [1990, 79.4], [2000, 81.1], [2010, 83.0], [2020, 84.6], [2023, 84.0]],
  },
  {
    id: 'unemployment', label: 'Unemployment rate', unit: '% of the labour force', decimals: 1,
    source: 'Labour Force Survey, Statistics Bureau of Japan',
    points: [[1970, 1.1], [1980, 2.0], [1990, 2.1], [2000, 4.7], [2010, 5.1], [2015, 3.4], [2020, 2.8], [2024, 2.5]],
  },
  {
    id: 'cpi', label: 'Inflation (CPI)', unit: '% change on the year before', decimals: 1,
    source: 'Consumer Price Index, Statistics Bureau of Japan',
    points: CPI_TREND.points,
  },
];
