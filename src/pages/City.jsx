import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { CITY_BASE } from '../data/site';
import { POPULAR, resolveCity } from '../data/cities';
import { FAQS } from '../data/faqs';
import useNow from '../hooks/useNow';
import { clock, nearestCities } from '../lib/geo';
import CityBand from '../components/CityBand';
import CityLinks from '../components/CityLinks';
import FaqList from '../components/FaqList';
import Hero from '../components/Hero';
import ReadyLists from '../components/home/ReadyLists';
import NotFound from './NotFound';

export default function City() {
  const { city: param } = useParams();
  const city = useMemo(() => resolveCity(param), [param]);
  const now = useNow();

  if (!city) return <NotFound />;
  if (city.slug !== param) return <Navigate to={`${CITY_BASE}/${city.slug}`} replace />;

  const others = city.listed ? nearestCities(city, 6).map((item) => item.city) : POPULAR;

  return (
    <>
      <Hero
        title={<>The to-do list for <em>{city.name}</em></>}
        text={`Plan your day in ${city.name} with a free list for daily, weekly and one-off tasks. No account needed.`}
      >
        {city.listed && (
          <p className="hero-note">
            {city.name}, {city.country}{now ? `. It is ${clock(now, city.timeZone)} there now.` : ''}
          </p>
        )}
      </Hero>

      <div className="light">
        <section className="wrap section split">
          <div>
            <h2>Start your list in {city.name}</h2>
            <p>Pick one and it opens as your own list, ready to change.</p>
          </div>
          <ReadyLists />
        </section>

        <section className="wrap section split">
          <h2>Good to know</h2>
          <FaqList items={FAQS.slice(0, 5)} />
        </section>

        <section className="wrap section split">
          <h2>{city.listed ? `Cities close to ${city.name}` : 'Other cities'}</h2>
          <div>
            <CityLinks cities={others} />
            <p><Link to={CITY_BASE}>See all cities</Link></p>
          </div>
        </section>

        <CityBand title="Looking for another city?" />
      </div>
    </>
  );
}
