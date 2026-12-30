import { EMAIL } from "@/lib/site";

/** The last row of a page, set like the other titled groups. */
export const Contact = () => (
  <section>
    <h2>contact</h2>
    <address>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </address>
  </section>
);
