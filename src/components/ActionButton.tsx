import { cn } from "@/utils/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  href: string;
  download?: string;
};

export const ActionButton = ({
  className,
  children,
  href,
  download,
}: Props) => (
  <a
    href={href}
    download={download}
    className={cn(
      "relative inline-flex h-12 overflow-hidden rounded-full p-px focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 focus-visible:ring-offset-1 focus-visible:ring-offset-blue-400",
      className,
    )}
  >
    <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] motion-reduce:animate-none" />
    <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gray-900 px-4 py-1 text-sm font-semibold text-gray-100 backdrop-blur-3xl hover:bg-gray-800">
      {children}
    </span>
  </a>
);
