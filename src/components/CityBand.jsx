import { POPULAR } from '../data/cities';
import CityLinks from './CityLinks';
import CitySearch from './CitySearch';

/** Last section before the footer: open the page for a city. */
export default function CityBand({ title }) {
  return (
    <section className="city-band">
      <div className="wrap split">
        <div>
          <h2>{title}</h2>
          <p>Type any city and its to-do page opens.</p>
        </div>
        <div>
          <CitySearch />
          <CityLinks cities={POPULAR.slice(0, 5)} />
        </div>
      </div>
    </section>
  );
}
