/** Centred heading, with an optional small label above it and button below. */
export default function SectionHead({ icon: Icon, label, title, children, action }) {
  return (
    <div className="section-head">
      {label && <p className="label"><Icon size={16} aria-hidden="true" /> {label}</p>}
      <h2>{title}</h2>
      {children && <p className="section-head-text">{children}</p>}
      {action}
    </div>
  );
}
