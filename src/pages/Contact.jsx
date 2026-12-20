import { useState } from 'react';
import { Mail } from 'lucide-react';
import { gmailUrl, mailtoUrl } from '../lib/mail';
import PageHeader from '../components/PageHeader';

const TOPICS = ['Something is broken', 'Feature idea', 'Question', 'Something else'];

const STEPS = [
  ['Write your message', 'Pick a topic and tell us what you need.'],
  ['Gmail opens', 'Your message is already filled in, with our address.'],
  ['Press Send', 'Nothing is sent until you do. We reply to the address you send from.'],
];

export default function Contact() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  const email = () => [`${topic} (Digi Todos)`, `${message.trim()}\r\n\r\n${name.trim()}`];
  const openMailApp = () => window.open(mailtoUrl(...email()), '_self');

  const submit = (event) => {
    event.preventDefault();
    // Phones open the Gmail app (or another mail app); Gmail's website cannot start a message there.
    if (window.matchMedia('(pointer: coarse)').matches) openMailApp();
    else window.open(gmailUrl(...email()), '_blank', 'noopener');
    setOpened(true);
  };

  return (
    <>
      <PageHeader title="Contact">Report a bug, share an idea or ask a question.</PageHeader>
      <div className="light">
        <div className="wrap columns">
          <div>
            <h2>How it works</h2>
            <ol className="contact-steps">
              {STEPS.map(([title, text]) => <li key={title}><b>{title}</b><p>{text}</p></li>)}
            </ol>
          </div>
          <form className="contact-form paper" onSubmit={submit}>
            <fieldset>
              <legend>Topic</legend>
              {TOPICS.map((item) => (
                <label key={item}>
                  <input type="radio" name="topic" checked={topic === item} onChange={() => setTopic(item)} />{item}
                </label>
              ))}
            </fieldset>
            <label htmlFor="name">Your name</label>
            <input id="name" required maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="message">Message</label>
            <textarea id="message" required rows={6} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} />
            <button type="submit" className="button"><Mail size={20} aria-hidden="true" /> Open in Gmail</button>
            <p role="status">
              {opened && (
                <>
                  Your message is ready. Press Send there to finish. Gmail did not open?{' '}
                  <button type="button" onClick={openMailApp}>Use your mail app</button>
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
