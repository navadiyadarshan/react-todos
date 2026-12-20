import { Link } from 'react-router';
import { ChartColumn, ListChecks, Lock, MoveVertical, Repeat } from 'lucide-react';
import { FAQS } from '../data/faqs';
import FaqList from '../components/FaqList';
import CheckList from '../components/home/CheckList';
import HomeHero from '../components/home/HomeHero';
import OrderPicture from '../components/home/OrderPicture';
import ReadyLists from '../components/home/ReadyLists';
import Repeats from '../components/home/Repeats';
import SectionHead from '../components/home/SectionHead';
import ThreeCards from '../components/home/ThreeCards';

const LISTS = ['Lists for home, work, study and health', 'Daily, weekly and one-off tasks in each', 'Change or delete any task later'];
const ORDER = ['Drag a task to move it', 'Use the arrow buttons on a phone or keyboard', 'Press Undo after deleting the wrong task'];
const PRIVACY = ['Tasks are saved on your own device', 'Nothing you write is sent to us', 'No cookies and no analytics', 'Delete everything whenever you like'];
const HANDY = ['Opens without internet after the first visit', 'Installs on your phone or computer', 'Changes are saved straight away', 'No password to remember'];

export default function Home() {
  return (
    <>
      <HomeHero />
      <div className="light home">
        <section className="wrap">
          <SectionHead title="One list, from first task to finished week">
            No projects to set up and no account to make. Open it, type what you need to do, and start.
          </SectionHead>
          <ThreeCards />
        </section>

        <section className="wrap">
          <SectionHead
            icon={Repeat} label="Repeating tasks" title="Write it once and it comes back on time"
            action={<Link className="button" to="/features">See all features</Link>}
          >
            Choose how often when you add a task. The list opens it again for you.
          </SectionHead>
          <Repeats />
        </section>

        <section className="wrap home-row">
          <div>
            <p className="label"><ListChecks size={16} aria-hidden="true" /> Ready-made lists</p>
            <h2>Not sure where to start? Take a list</h2>
            <p>Pick one and it opens as your own list, ready to change.</p>
            <CheckList items={LISTS} />
          </div>
          <ReadyLists />
        </section>

        <section className="wrap home-row is-flipped">
          <OrderPicture />
          <div>
            <p className="label"><MoveVertical size={16} aria-hidden="true" /> Your own order</p>
            <h2>Put what matters at the top</h2>
            <p>The list stays in the order you choose, and a mistake is easy to take back.</p>
            <CheckList items={ORDER} />
            <Link className="button" to="/app">Open my todos</Link>
          </div>
        </section>

        <section className="wrap">
          <SectionHead
            icon={ChartColumn} label="Dashboard" title="See how your week is going"
            action={<Link className="button" to="/app">Open my dashboard</Link>}
          >
            What is left, what you completed each day, your streak and the task that has waited longest.
          </SectionHead>
          <ul className="facts">
            <li><b>Free</b> with no paid plan</li>
            <li><b>No account</b> to create</li>
            <li><b>No ads</b> on any page</li>
          </ul>
          <div className="picture-panel shot-panel">
            <img
              src="/screenshots/screenshot-1.png" width="1200" height="800" loading="lazy"
              alt="The Digi Todos dashboard with six sample tasks, the week in bars and tasks that are coming back"
            />
          </div>
        </section>

        <section className="wrap">
          <span className="lock"><Lock size={24} aria-hidden="true" /></span>
          <SectionHead title="Your tasks stay with you" action={<Link className="button" to="/privacy">Read the privacy policy</Link>}>
            The list lives in your browser, so we never see what you write.
          </SectionHead>
          <div className="two-cards">
            <div><h3>Privacy</h3><CheckList items={PRIVACY} /></div>
            <div><h3>Always at hand</h3><CheckList items={HANDY} /></div>
          </div>
        </section>

        <section className="wrap home-faq">
          <SectionHead title="Good to know" />
          <FaqList items={FAQS.slice(0, 5)} />
          <p><Link to="/faq">Read all questions</Link></p>
        </section>
      </div>
    </>
  );
}
