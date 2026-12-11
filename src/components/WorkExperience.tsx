import { getImageProps } from "next/image";
import { MeteorLine } from "./MeteorLine";
import { WorkExperienceTabs } from "./WorkExperienceTabs";

type Item = {
  logo: string;
  company: string;
  companyFull?: string;
  role: string;
  date: string;
  place: string;
  bullets: string[];
};

/**
 * Server wrapper: resolves optimized logo URLs and renders every panel's
 * content on the server, so the client island only owns tab state.
 */
const WorkExperience = ({ items }: { items: Item[] }) => (
  <WorkExperienceTabs
    meteor={<MeteorLine height={280} />}
    tabs={items.map((item) => {
      const { props } = getImageProps({
        alt: `${item.company} logo`,
        src: item.logo,
        width: 16,
        height: 16,
      });
      return {
        company: item.company,
        logo: (
          // biome-ignore lint/performance/noImgElement: props come from next/image getImageProps
          <img
            {...props}
            alt={props.alt}
            className="aspect-square flex-shrink-0 object-contain transition duration-200"
          />
        ),
        panel: (
          <>
            <div className="flex flex-col space-y-2">
              <h3 className="text-xl font-semibold text-gray-100">
                {item.role}{" "}
                <span className="whitespace-nowrap text-blue-500">
                  @ {item.companyFull ?? item.company}
                </span>
              </h3>
              <p className="text-sm leading-6 text-gray-400">
                {item.date}
                <br />
                {item.place}
              </p>
            </div>
            <ul className="mt-6 list-none space-y-3">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex flex-row items-start gap-3 text-base leading-7"
                >
                  {/* Centred on the first line. */}
                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-blue-500"
                  />
                  <p className="text-gray-300">{bullet}</p>
                </li>
              ))}
            </ul>
          </>
        ),
      };
    })}
  />
);

export { WorkExperience };
