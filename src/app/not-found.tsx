import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section top">
      <div className="wrap stack">
        <h1>This path ends in the trees</h1>
        <p className="lead">The page you were looking for is not here.</p>
        <div className="actions">
          <Link href="/" className="btn btn-solid">
            Back to home
          </Link>
          <Link href="/packages" className="btn btn-line">
            See packages
          </Link>
        </div>
      </div>
    </section>
  );
}
