import { format } from "date-fns";
import Link from "next/link";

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
  <Link href={href} className="group relative px-10 py-5">
    <span
      aria-hidden="true"
      className="absolute inset-0 h-full w-full scale-90 rounded-lg bg-gray-800 opacity-0 transition duration-150 group-hover:scale-100 group-hover:opacity-100"
    />
    <div className="relative z-50">
      <small className="border-l border-gray-500 pl-2 text-gray-500">
        <time dateTime={date}>{format(new Date(date), "MMMM do yyyy")}</time>
      </small>

      <h2 className="mt-4 text-lg font-bold text-gray-100">{title}</h2>
      <p className="mt-2 max-w-4xl text-sm leading-loose text-gray-400">
        {description}
      </p>
      <p className="mt-4 text-sm text-blue-500">Learn more</p>
    </div>
  </Link>
);
