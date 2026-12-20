import { Link } from 'react-router';
import licence from '../../LICENSE?raw';
import { SITE } from '../data/site';
import PageBody from '../components/PageBody';
import PageHeader from '../components/PageHeader';

const PARAGRAPHS = licence.trim().split(/\r?\n\r?\n/).slice(1);

export default function License() {
  return (
    <>
      <PageHeader title="MIT License">The code behind {SITE.name} is open source.</PageHeader>
      <PageBody>
        <p className="lead">
          You can use, change, share and sell this code, as long as you keep the notice below with it. It comes
          without a warranty.
        </p>
        <div className="paper license-text">
          {PARAGRAPHS.map((text) => <p key={text}>{text}</p>)}
        </div>
        <p>
          The code is on <a href={SITE.repo}>GitHub</a>. Read more <Link to="/about">about us</Link>.
        </p>
      </PageBody>
    </>
  );
}
