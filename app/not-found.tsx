import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero hero-bg" style={{ minHeight: "70vh" }}>
      <div className="container stack" style={{ gap: 20 }}>
        <span className="pill">404</span>
        <h1 className="h1">This page doesn&apos;t exist.</h1>
        <p className="lead">It may have moved. Try the home page or get in touch.</p>
        <div className="row"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/contact" className="btn btn-outline">Contact us</Link></div>
      </div>
    </section>
  );
}
