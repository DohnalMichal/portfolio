import Link from "next/link";
import { formatDate } from "@/lib/date";

type ArticleLinkProps = {
  href: string;
  date: string;
  title: string;
  description: string;
};

export const ArticleLink = ({
  href,
  date,
  title,
  description,
}: ArticleLinkProps) => (
  // The negative margin keeps the text on the page's left line while the
  // hover background reaches past it.
  <Link href={href} className="group relative -mx-4 px-4 py-6 xl:-mx-6 xl:px-6">
    <span
      aria-hidden="true"
      className="absolute inset-0 h-full w-full scale-90 rounded-xl bg-gray-800 opacity-0 transition duration-150 group-hover:scale-100 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:transition-none"
    />
    <div className="relative z-50">
      <small className="border-l border-gray-500 pl-2 text-sm text-gray-400">
        <time dateTime={date}>{formatDate(date)}</time>
      </small>

      <h2 className="mt-3 text-xl font-semibold text-gray-100">{title}</h2>
      <p className="mt-2 text-base leading-7 text-gray-400">{description}</p>
      {/* Like a link in an article: blue-500, blue-400 on the hover background. */}
      <p className="mt-3 text-sm font-medium text-blue-500 transition-colors group-hover:text-blue-400">
        Learn more
      </p>
    </div>
  </Link>
);
