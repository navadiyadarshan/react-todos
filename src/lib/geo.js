import { CITIES } from '../data/cities.js';

const rad = (deg) => (deg * Math.PI) / 180;

export const distanceKm = (a, b) => {
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
};

export const nearestCities = (point, limit = 1) =>
  CITIES.filter((city) => city.slug !== point.slug)
    .map((city) => ({ city, km: distanceKm(point, city) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);

const formatters = new Map();
const parts = (ms, timeZone) => {
  if (!formatters.has(timeZone)) {
    formatters.set(
      timeZone,
      new Intl.DateTimeFormat('en-GB', {
        timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
      }),
    );
  }
  return Object.fromEntries(formatters.get(timeZone).formatToParts(ms).map((p) => [p.type, Number(p.value)]));
};

// Formatted by hand because "am" and "pm" are written differently between browsers.
export const clock = (ms, timeZone) => {
  const { hour, minute } = parts(ms, timeZone);
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
};

