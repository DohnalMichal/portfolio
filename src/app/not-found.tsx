import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="home">
      <h1>there is no page here.</h1>
      <p className="intro">
        <Link href="/">go to the home page</Link>
      </p>
    </main>
  );
}
