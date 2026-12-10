import { useId } from "react";

type MeteorProps = {
  /**
   * Delay before the first shooting cycle (in seconds)
   * @default 5
   */
  delay?: number;
  /**
   * Duration of the shooting animation (in seconds)
   * @default 3
   */
  duration?: number;
  /**
   * Controls how far (in px) the meteor travels vertically
   */
  height?: number;
};

/**
 * Same scale trick as BackgroundBeams: animating x1/x2/y1/y2 from 0 to
 * (100%, 95%, 100%, 75%) with one timing equals scaling the final gradient
 * vector from 0 to 1. SMIL, no JavaScript; static line for reduced motion.
 */
const MeteorLine = ({ delay = 5, duration = 3, height = 220 }: MeteorProps) => {
  const gradientId = useId();

  return (
    <div
      className="absolute -left-6 w-px overflow-hidden bg-zinc-800"
      style={{ height }}
    >
      <svg
        aria-hidden="true"
        width="1"
        height={height}
        viewBox={`0 0 1 ${height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute motion-reduce:hidden"
      >
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="100%"
            x2="95%"
            y1="100%"
            y2="75%"
            gradientTransform="scale(0)"
          >
            <animateTransform
              attributeName="gradientTransform"
              type="scale"
              values="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1"
              dur={`${duration}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <stop stopColor="#18CCFC" stopOpacity="0" />
            <stop stopColor="#18CCFC" />
            <stop offset="32.5%" stopColor="#6344F5" />
            <stop offset="100%" stopColor="#AE48FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`M0.5 0 L0.5 ${height}`}
          stroke={`url(#${gradientId})`}
          strokeOpacity="1"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
};

export { MeteorLine };
