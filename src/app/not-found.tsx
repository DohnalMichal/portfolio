import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="home">
      <h1>There is no page here.</h1>
      <p className="about">
        <Link href="/">Go to the home page</Link>
      </p>
    </main>
  );
}
