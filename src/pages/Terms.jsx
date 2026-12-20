import { Link } from 'react-router';
import { SITE } from '../data/site';
import PageBody from '../components/PageBody';
import PageHeader from '../components/PageHeader';

export default function Terms() {
  return (
    <>
      <PageHeader title="Terms of use">Last updated on {SITE.legalUpdated}</PageHeader>
      <PageBody>
        <p>By using {SITE.name} you agree to these terms. If you do not agree, please do not use it.</p>

        <h2>The service</h2>
        <p>
          {SITE.name} is a free to-do list that runs in your browser. Features may change, and the website may
          be unavailable or closed at any time.
        </p>

        <h2>Your tasks</h2>
        <p>
          What you write belongs to you. It is stored only on your device, and you are responsible for keeping
          your own copy of anything important. We cannot restore a lost list.
        </p>

        <h2>Acceptable use</h2>
        <p>Do not try to disrupt the website, break its security or use it for anything unlawful.</p>

        <h2>Do not rely on it for critical matters</h2>
        <p>
          {SITE.name} does not send reminders. Do not depend on it for medication, safety or legal deadlines.
        </p>

        <h2>No warranty</h2>
        <p>
          The service is provided “as is”, without warranties of any kind. As far as the law allows, we are not
          liable for loss of data or other loss that comes from using it. Nothing here limits rights you have
          by law.
        </p>

        <h2>Open source code</h2>
        <p>
          These terms are for the website. Its code is open source, and you can copy and change it under
          the <Link to="/mit-license">MIT License</Link>.
        </p>

        <h2>Other websites</h2>
        <p>We link to websites such as GitHub. They have their own terms, and we do not control them.</p>

        <h2>Changes</h2>
        <p>
          Updated terms will appear on this page with a new date. See also the{' '}
          <Link to="/privacy">privacy policy</Link> and{' '}
          <Link to="/contact">contact page</Link>.
        </p>
      </PageBody>
    </>
  );
}
