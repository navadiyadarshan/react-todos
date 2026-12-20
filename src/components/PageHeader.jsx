export default function PageHeader({ title, children, after }) {
  return (
    <div className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
        {after}
      </div>
    </div>
  );
}
