import Link from "next/link";
import type { Entry } from "@/data/home";
import { lower } from "@/lib/lower";

/** A titled group: the title on the left edge, its entries on the text axis. */
export const Entries = ({
  title,
  items,
}: {
  title: string;
  items: Entry[];
}) => (
  <section>
    <h2>{lower(title)}</h2>
    <ul>
      {items.map(({ name, when, href, text }) => (
        <li key={name}>
          <h3>
            {href ? <Link href={href}>{lower(name)}</Link> : lower(name)}
            {when && <span className="when"> {when}</span>}
          </h3>
          <p>{lower(text)}</p>
        </li>
      ))}
    </ul>
  </section>
);
