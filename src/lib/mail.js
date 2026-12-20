import { SITE } from '../data/site';

const query = (fields) =>
  Object.entries(fields).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&');

/** The address of a new Gmail message that is already filled in. */
export const gmailUrl = (subject, body) =>
  `https://mail.google.com/mail/?${query({ view: 'cm', fs: 1, to: SITE.email, su: subject, body })}`;

/** The same message for the mail app on this device. */
export const mailtoUrl = (subject, body) => `mailto:${SITE.email}?${query({ subject, body })}`;
