import { Link } from 'react-router';
import { Code, Globe, Mail } from 'lucide-react';
import { SITE } from '../data/site';
import CheckList from '../components/home/CheckList';
import PageHeader from '../components/PageHeader';

const PROMISES = [
  ['Your list is yours', 'Tasks stay in your browser. There is no account, no tracking and no advertising.'],
  ['Free', 'There is no paid plan and no trial that runs out.'],
  ['Works offline', 'After the first visit it opens without internet, and every change is saved at once.'],
  ['Clear about its limits', 'It does not sync between devices or send reminders, and we say so before you start.'],
];

const TOOLS = [
  ['React', 'https://react.dev', 'MIT'],
  ['React Router', 'https://reactrouter.com', 'MIT'],
  ['Vite', 'https://vite.dev', 'MIT'],
  ['Lucide icons', 'https://lucide.dev', 'ISC'],
];

export default function About() {
  return (
    <>
      <PageHeader title="About us">{SITE.name} is a small to-do list, made by one person.</PageHeader>
      <div className="light">
        <div className="wrap columns">
          <div className="paper maker">
            <span aria-hidden="true">DN</span>
            <h2>{SITE.author}</h2>
            <p>Full stack developer</p>
            <p>Anand, Gujarat, India</p>
            <ul>
              <li><a href={SITE.portfolio}><Globe size={20} aria-hidden="true" /> My website</a></li>
              <li><a href={SITE.profile}><Code size={20} aria-hidden="true" /> GitHub</a></li>
              <li><Link to="/contact"><Mail size={20} aria-hidden="true" /> Send a message</Link></li>
            </ul>
          </div>
          <div className="prose about">
            <h2>Why it exists</h2>
            <p>
              Most days are made of the same few things, plus one or two new ones. Writing the same task again every
              morning is a chore of its own.
            </p>
            <p>
              {SITE.name} is built around that. You write a daily or weekly task once, complete it, and it comes back
              when it is due. One-off tasks sit in the same list and stay completed.
            </p>

            <h2>Who makes it</h2>
            <p>
              {SITE.name} is designed and built by {SITE.author}, a full stack developer from Anand in Gujarat, India,
              with a BSc in Computer Science from M.B. Patel Science College, Sardar Patel University.
            </p>
            <p>
              It began as a project for learning React and has grown since. Darshan also
              makes <a href="https://weather-x-info.netlify.app">Weather X</a>, a website for checking the weather in
              any city.
            </p>

            <h2>What you can count on</h2>
            <ul className="promises">
              {PROMISES.map(([title, text]) => <li key={title}><b>{title}</b><p>{text}</p></li>)}
            </ul>

            <h2>Open source</h2>
            <p>The code is public under the MIT License. You are free to:</p>
            <CheckList items={['use it for anything, including paid work', 'change it to suit you', 'share it, or sell your own version']} />
            <p>
              In return, keep the copyright and license notice with your copy. The code comes without a warranty.
            </p>
            <p className="about-links">
              <Link to="/mit-license" className="button">Read the license</Link>
              <a href={SITE.repo}>See the code on GitHub</a>
            </p>

            <h2>What it is built with</h2>
            <p>These open source projects do a lot of the work, each under its own license.</p>
            <ul className="tools">
              {TOOLS.map(([name, url, license]) => <li key={name}><a href={url}>{name}</a> <span>{license}</span></li>)}
            </ul>

            <h2>Why there are city pages</h2>
            <p>
              Each one opens the same list with that city’s name on it, so people who look for a to-do app where they
              live can find it and share the page with others there.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
