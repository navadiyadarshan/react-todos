// To add a city page, add one line here. The route, sitemap entry, search
// suggestion and static HTML file are all generated from this list.
const rows = [
  // slug, name, country, latitude, longitude, time zone, old or alternative names
  ['ahmedabad', 'Ahmedabad', 'India', 23.02, 72.57, 'Asia/Kolkata', ['amdavad']],
  ['bengaluru', 'Bengaluru', 'India', 12.97, 77.59, 'Asia/Kolkata', ['bangalore']],
  ['bhopal', 'Bhopal', 'India', 23.26, 77.41, 'Asia/Kolkata'],
  ['chandigarh', 'Chandigarh', 'India', 30.73, 76.78, 'Asia/Kolkata'],
  ['chennai', 'Chennai', 'India', 13.08, 80.27, 'Asia/Kolkata', ['madras']],
  ['coimbatore', 'Coimbatore', 'India', 11.02, 76.96, 'Asia/Kolkata'],
  ['delhi', 'Delhi', 'India', 28.61, 77.21, 'Asia/Kolkata', ['new-delhi']],
  ['hyderabad', 'Hyderabad', 'India', 17.39, 78.49, 'Asia/Kolkata'],
  ['indore', 'Indore', 'India', 22.72, 75.86, 'Asia/Kolkata'],
  ['jaipur', 'Jaipur', 'India', 26.91, 75.79, 'Asia/Kolkata'],
  ['kochi', 'Kochi', 'India', 9.93, 76.27, 'Asia/Kolkata', ['cochin']],
  ['kolkata', 'Kolkata', 'India', 22.57, 88.36, 'Asia/Kolkata', ['calcutta']],
  ['lucknow', 'Lucknow', 'India', 26.85, 80.95, 'Asia/Kolkata'],
  ['mumbai', 'Mumbai', 'India', 19.08, 72.88, 'Asia/Kolkata', ['bombay']],
  ['nagpur', 'Nagpur', 'India', 21.15, 79.09, 'Asia/Kolkata'],
  ['patna', 'Patna', 'India', 25.59, 85.14, 'Asia/Kolkata'],
  ['pune', 'Pune', 'India', 18.52, 73.86, 'Asia/Kolkata', ['poona']],
  ['rajkot', 'Rajkot', 'India', 22.3, 70.8, 'Asia/Kolkata'],
  ['surat', 'Surat', 'India', 21.17, 72.83, 'Asia/Kolkata'],
  ['vadodara', 'Vadodara', 'India', 22.31, 73.18, 'Asia/Kolkata', ['baroda']],
  ['dhaka', 'Dhaka', 'Bangladesh', 23.81, 90.41, 'Asia/Dhaka'],
  ['kathmandu', 'Kathmandu', 'Nepal', 27.72, 85.32, 'Asia/Kathmandu'],
  ['colombo', 'Colombo', 'Sri Lanka', 6.93, 79.86, 'Asia/Colombo'],
  ['karachi', 'Karachi', 'Pakistan', 24.86, 67.01, 'Asia/Karachi'],
  ['dubai', 'Dubai', 'United Arab Emirates', 25.2, 55.27, 'Asia/Dubai'],
  ['abu-dhabi', 'Abu Dhabi', 'United Arab Emirates', 24.45, 54.38, 'Asia/Dubai'],
  ['singapore', 'Singapore', 'Singapore', 1.35, 103.82, 'Asia/Singapore'],
  ['kuala-lumpur', 'Kuala Lumpur', 'Malaysia', 3.14, 101.69, 'Asia/Kuala_Lumpur'],
  ['tokyo', 'Tokyo', 'Japan', 35.68, 139.69, 'Asia/Tokyo'],
  ['london', 'London', 'United Kingdom', 51.51, -0.13, 'Europe/London'],
  ['birmingham', 'Birmingham', 'United Kingdom', 52.48, -1.9, 'Europe/London'],
  ['manchester', 'Manchester', 'United Kingdom', 53.48, -2.24, 'Europe/London'],
  ['dublin', 'Dublin', 'Ireland', 53.35, -6.26, 'Europe/Dublin'],
  ['paris', 'Paris', 'France', 48.86, 2.35, 'Europe/Paris'],
  ['berlin', 'Berlin', 'Germany', 52.52, 13.4, 'Europe/Berlin'],
  ['amsterdam', 'Amsterdam', 'Netherlands', 52.37, 4.9, 'Europe/Amsterdam'],
  ['new-york', 'New York', 'United States', 40.71, -74.01, 'America/New_York', ['nyc', 'new-york-city']],
  ['chicago', 'Chicago', 'United States', 41.88, -87.63, 'America/Chicago'],
  ['houston', 'Houston', 'United States', 29.76, -95.37, 'America/Chicago'],
  ['los-angeles', 'Los Angeles', 'United States', 34.05, -118.24, 'America/Los_Angeles', ['la']],
  ['san-francisco', 'San Francisco', 'United States', 37.77, -122.42, 'America/Los_Angeles', ['sf']],
  ['seattle', 'Seattle', 'United States', 47.61, -122.33, 'America/Los_Angeles'],
  ['toronto', 'Toronto', 'Canada', 43.65, -79.38, 'America/Toronto'],
  ['vancouver', 'Vancouver', 'Canada', 49.28, -123.12, 'America/Vancouver'],
  ['sydney', 'Sydney', 'Australia', -33.87, 151.21, 'Australia/Sydney'],
  ['melbourne', 'Melbourne', 'Australia', -37.81, 144.96, 'Australia/Melbourne'],
  ['auckland', 'Auckland', 'New Zealand', -36.85, 174.76, 'Pacific/Auckland'],
  ['nairobi', 'Nairobi', 'Kenya', -1.29, 36.82, 'Africa/Nairobi'],
  ['johannesburg', 'Johannesburg', 'South Africa', -26.2, 28.05, 'Africa/Johannesburg'],
];

export const CITIES = rows.map(([slug, name, country, lat, lon, timeZone, aliases = []]) => ({
  slug, name, country, lat, lon, timeZone, aliases,
}));

const bySlug = new Map(CITIES.map((city) => [city.slug, city]));
const byAlias = new Map(CITIES.flatMap((city) => city.aliases.map((alias) => [alias, city])));

export const POPULAR = ['surat', 'mumbai', 'delhi', 'bengaluru', 'london', 'new-york'].map((s) => bySlug.get(s));

export const citiesByCountry = () => {
  const groups = new Map();
  for (const city of CITIES) {
    if (!groups.has(city.country)) groups.set(city.country, []);
    groups.get(city.country).push(city);
  }
  return [...groups];
};

// "New Delhi" -> "new-delhi", "São Paulo" -> "sao-paulo". Non-Latin names are kept.
export const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/, '');

const titleCase = (slug) =>
  slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

/**
 * Turns the last part of the URL into a city.
 * - listed city:  full details, `listed: true`
 * - alias:        the listed city
 * The slug can differ from the one asked for; the page then redirects to it.
 * - other names:  just a name, `listed: false`
 * - not a name:   null
 */
export const resolveCity = (param) => {
  const slug = slugify(param ?? '');
  if (!slug) return null;
  const known = bySlug.get(slug) ?? byAlias.get(slug);
  if (known) return { ...known, listed: true };
  if (slug.length < 2) return null;
  return { slug, name: titleCase(slug), listed: false };
};

export const searchCities = (query, limit = 6) => {
  const q = slugify(query);
  if (!q) return [];
  const starts = [];
  const contains = [];
  for (const city of CITIES) {
    if ([city.slug, ...city.aliases].some((s) => s.startsWith(q))) starts.push(city);
    else if (city.slug.includes(q) || slugify(city.country).startsWith(q)) contains.push(city);
  }
  return [...starts, ...contains].slice(0, limit);
};
