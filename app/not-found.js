import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/ocean-prana-logo.png" alt="Ocean Prana" width="215" height="114" />
      <h1>This page is out of depth.</h1>
      <p>Return to Ocean Prana and continue exploring.</p>
      <Link className="button button-light" href="/" prefetch={false}>
        Back to home
      </Link>
    </main>
  );
}
