import { Link } from 'react-router';
import { Mail } from 'lucide-react';
import { FAQS } from '../data/faqs';
import FaqList from '../components/FaqList';
import PageHeader from '../components/PageHeader';

const TOPICS = [...new Set(FAQS.map(({ topic }) => topic))].map((topic) => ({
  topic,
  id: topic.toLowerCase().replaceAll(' ', '-'),
  items: FAQS.filter((item) => item.topic === topic),
}));

export default function Faq() {
  return (
    <>
      <PageHeader title="Questions and answers">About your tasks, your data and how the list works.</PageHeader>
      <div className="light">
        <div className="wrap columns">
          <div className="faq-side">
            <nav aria-label="Topics">
              <ul>
                {TOPICS.map(({ topic, id, items }) => (
                  <li key={id}><a href={`#${id}`}>{topic} <span>{items.length}</span></a></li>
                ))}
              </ul>
            </nav>
            <div className="faq-ask">
              <h2>Not answered here?</h2>
              <p>Write to us and we will reply by email.</p>
              <Link to="/contact" className="button"><Mail size={20} aria-hidden="true" /> Contact us</Link>
            </div>
          </div>
          <div className="faq-topics">
            {TOPICS.map(({ topic, id, items }) => (
              <section key={id} id={id} className="paper">
                <h2>{topic}</h2>
                <FaqList items={items} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
