import { citiesByCountry } from '../data/cities';
import CityLinks from '../components/CityLinks';
import CitySearch from '../components/CitySearch';
import PageHeader from '../components/PageHeader';

export default function Cities() {
  return (
    <>
      <PageHeader title="Find your city" after={<CitySearch />}>
        If it is not in the list below, type its name and the page still opens.
      </PageHeader>
      <div className="light">
        <div className="wrap countries">
          {citiesByCountry().map(([country, cities]) => (
            <section key={country} className="country">
              <h2>{country}</h2>
              <CityLinks cities={cities} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
