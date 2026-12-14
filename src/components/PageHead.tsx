export function PageHead({ eyebrow, title, em, lede, children }: { eyebrow: string; title: string; em?: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="page-head">
      <div className="wrap page-head__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display page-head__title">
            {title} {em && <em>{em}</em>}
          </h1>
        </div>
        {lede && <p className="page-head__lede muted">{lede}</p>}
      </div>
      {children}
    </header>
  );
}
