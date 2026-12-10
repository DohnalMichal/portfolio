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
            <div className="flex flex-col space-y-4">
              <h3 className="text-2xl font-bold text-gray-100 sm:text-lg md:text-xl">
                {item.role}{" "}
                <span className="text-blue-500">
                  @ {item.companyFull ?? item.company}
                </span>
              </h3>
              <p className="text-sm tracking-widest text-gray-300">
                {item.date}
                <br />
                {item.place}
              </p>
            </div>
            <ul className="mt-4 list-none">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex flex-row items-start space-x-2 text-sm"
                >
                  <div
                    aria-hidden="true"
                    className="mt-4 min-h-2 min-w-2 rounded-full bg-blue-500"
                  />
                  <p className="mt-2 text-gray-300">{bullet}</p>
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
