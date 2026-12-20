import { Link } from 'react-router';
import { CITY_BASE } from '../data/site';

export default function CityLinks({ cities }) {
  return (
    <ul className="city-links">
      {cities.map((city) => (
        <li key={city.slug}><Link to={`${CITY_BASE}/${city.slug}`}>{city.name}</Link></li>
      ))}
    </ul>
  );
}
