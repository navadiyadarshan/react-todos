import { Link } from 'react-router';
import { SITE } from '../data/site';
import PageBody from '../components/PageBody';
import PageHeader from '../components/PageHeader';

export default function Privacy() {
  return (
    <>
      <PageHeader title="Privacy policy">Last updated on {SITE.legalUpdated}</PageHeader>
      <PageBody>
        <p className="lead">
          Your tasks stay in your browser. {SITE.name} has no accounts, no advertising and no analytics.
        </p>

        <h2>What is stored on your device</h2>
        <p>{SITE.name} uses your browser’s local storage and offline cache to keep:</p>
        <ul>
          <li>your tasks: title, description, repeat setting, whether each is done and when it was added or last reset</li>
          <li>which tasks you completed on each of the last 60 days, for the week and streak on your dashboard</li>
          <li>a copy of the website’s own files, so it opens offline</li>
        </ul>
        <p>None of this is sent to us. We do not set cookies.</p>

        <h2>Location</h2>
        <p>
          If you press “Use my location”, your browser asks for permission first. Your position is compared
          with our list of cities inside your browser, and is then discarded. It is not saved or sent to us.
          Your browser or device may contact its own location provider to work out where you are.
        </p>
        <p>
          Opening a city page can request that page’s address from our host, so the city name in the address
          may appear in the host’s logs.
        </p>

        <h2>Hosting</h2>
        <p>
          The website is hosted by Netlify. Like any web host, it receives technical details when you load a
          page, such as your IP address, browser type and the address requested. Netlify handles this under{' '}
          <a href="https://www.netlify.com/privacy/">its own privacy policy</a>.
        </p>

        <h2>Contacting us</h2>
        <p>
          The contact form opens Gmail or your mail app with your name, topic and message filled in. We receive
          nothing until you press Send there. We then have your email address and what you wrote, and use them
          only to answer you. Gmail is covered by{' '}
          <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.
        </p>

        <h2>Deleting your data</h2>
        <p>
          Delete tasks one by one in your list, or clear the site data for {SITE.host} in your browser settings
          to remove everything. Because we hold no copy, deleted tasks cannot be recovered.
        </p>

        <h2>Children</h2>
        <p>{SITE.name} does not knowingly collect personal information from anyone, including children.</p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the new version will appear on this page with a new date. For questions, use
          the <Link to="/contact">contact page</Link>.
        </p>
      </PageBody>
    </>
  );
}
