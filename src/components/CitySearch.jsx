import { useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { LocateFixed, MapPin } from 'lucide-react';
import { CITY_BASE } from '../data/site';
import { searchCities, slugify } from '../data/cities';
import { nearestCities } from '../lib/geo';

const NEARBY_KM = 100;

const GEO_ERRORS = {
  1: 'Location is blocked for this site. Allow it in your browser, or type your city.',
  2: 'Your device could not find its location. Type your city instead.',
  3: 'Finding your location took too long. Try again, or type your city.',
};

/** A search field that shows the address it opens: /todo-app/your-city */
export default function CitySearch() {
  const id = useId();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [message, setMessage] = useState(null);
  const [locating, setLocating] = useState(false);

  const results = searchCities(query);
  const showList = open && results.length > 0;

  const go = (slug) => {
    setOpen(false);
    setMessage(null);
    setQuery('');
    navigate(`${CITY_BASE}/${slug}`);
  };

  const submit = (event) => {
    event.preventDefault();
    if (showList && active >= 0) return go(results[active].slug);
    const slug = slugify(query);
    if (slug.length < 2) return setMessage({ text: 'Type a city name, for example Surat.' });
    return go(slug);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape') setOpen(false);
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    if (!results.length) return;
    event.preventDefault();
    setOpen(true);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const from = active < 0 && step < 0 ? 0 : active;
    setActive((from + step + results.length) % results.length);
  };

  const locate = () => {
    if (!navigator.geolocation) {
      setMessage({ text: 'This browser cannot share a location. Type your city instead.' });
      return;
    }
    setLocating(true);
    setMessage(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        const [{ city, km }] = nearestCities({ lat: coords.latitude, lon: coords.longitude });
        if (km <= NEARBY_KM) go(city.slug);
        else setMessage({ text: `The nearest city page is ${city.name}, about ${Math.round(km)} km away.`, city });
      },
      (error) => {
        setLocating(false);
        setMessage({ text: GEO_ERRORS[error.code] ?? GEO_ERRORS[2] });
      },
      { maximumAge: 600000, timeout: 10000 },
    );
  };

  return (
    <div className="search">
      <form className="search-form" role="search" onSubmit={submit}>
        <div className="search-field">
          <MapPin size={20} aria-hidden="true" />
          <label htmlFor={`${id}-input`} className="sr-only">Type your city</label>
          <span className="search-prefix" aria-hidden="true">{CITY_BASE}/</span>
          <input
            id={`${id}-input`} type="text" role="combobox"
            aria-expanded={showList} aria-controls={`${id}-list`} aria-autocomplete="list"
            aria-activedescendant={showList && active >= 0 ? `${id}-${active}` : undefined}
            aria-describedby={`${id}-message`}
            autoComplete="off" autoCapitalize="words" spellCheck="false" enterKeyHint="go" maxLength={40}
            placeholder="your-city" value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); setMessage(null); }}
            onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKeyDown}
          />
        </div>
        <button type="submit" className="button">Open city</button>
      </form>
      <ul id={`${id}-list`} className="search-list" role="listbox" aria-label="Cities" hidden={!showList}>
        {results.map((city, index) => (
          <li
            key={city.slug} id={`${id}-${index}`} role="option" aria-selected={index === active}
            onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(index)} onClick={() => go(city.slug)}
          >
            <strong>{city.name}</strong> <span>{city.country}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="locate" onClick={locate} disabled={locating}>
        <LocateFixed size={18} /> {locating ? 'Finding your location…' : 'Use my location'}
      </button>
      <div id={`${id}-message`} className="search-error" role="alert">
        {message?.text}
        {message?.city && (
          <button type="button" onClick={() => go(message.city.slug)}>Open {message.city.name}</button>
        )}
      </div>
    </div>
  );
}
