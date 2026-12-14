import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-head page-head--404">
      <div className="wrap">
        <p className="eyebrow">Not found</p>
        <h1 className="display">
          This room is <em>empty</em>
        </h1>
        <p className="muted" style={{ marginTop: 20 }}>
          The page you were looking for isn&apos;t here.
        </p>
        <div style={{ marginTop: 32 }}>
          <Link href="/works" className="btn btn--ink">
            See the collection <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
