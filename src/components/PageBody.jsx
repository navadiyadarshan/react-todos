/** The light part of a text page, under its dark heading. */
export default function PageBody({ children }) {
  return (
    <div className="light">
      <div className="wrap prose">{children}</div>
    </div>
  );
}
