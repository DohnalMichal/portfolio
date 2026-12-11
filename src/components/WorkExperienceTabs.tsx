"use client";

import clsx from "clsx";
import { type ReactNode, useId, useRef, useState } from "react";
import { HoverHighlight } from "./HoverHighlight";

type Tab = { company: string; logo: ReactNode; panel: ReactNode };

/** ARIA tabs (APG pattern): roving tabindex, arrow/Home/End keys. */
export const WorkExperienceTabs = ({
  tabs,
  meteor,
}: {
  tabs: Tab[];
  meteor: ReactNode;
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const tabId = (index: number) => `${id}-tab-${index}`;
  const panelId = (index: number) => `${id}-panel-${index}`;

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let newIndex: number | null = null;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      newIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      newIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      newIndex = 0;
    } else if (e.key === "End") {
      newIndex = tabs.length - 1;
    }

    if (newIndex !== null) {
      e.preventDefault();
      setSelectedIndex(newIndex);
      tabRefs.current[newIndex]?.focus();
    }
  };

  return (
    <div className="mt-8 flex flex-col space-y-6 md:flex-row md:space-x-2 md:space-y-0">
      <div
        role="tablist"
        aria-label="Work experience"
        aria-orientation="vertical"
        className="relative flex flex-row gap-2 overflow-x-auto md:flex-col md:overflow-x-visible"
      >
        {/* It hangs 1.5rem left of the tabs: only where the page has that margin. */}
        <div className="hidden xl:contents">{meteor}</div>

        {tabs.map((tab, index) => (
          <div
            key={tab.company}
            role="none"
            data-hover-item
            className="group relative block"
          >
            <div className="relative">
              <button
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={tabId(index)}
                aria-selected={selectedIndex === index}
                aria-controls={panelId(index)}
                tabIndex={selectedIndex === index ? 0 : -1}
                className={clsx(
                  "group relative z-20 flex w-full min-w-28 cursor-pointer flex-row items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2 text-left text-gray-300",
                  selectedIndex === index && "bg-gray-800",
                )}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-800">
                  {tab.logo}
                </div>
                {tab.company}
              </button>
            </div>
          </div>
        ))}
        <HoverHighlight className="rounded-xl bg-gray-800" />
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.company}
          id={panelId(index)}
          role="tabpanel"
          aria-labelledby={tabId(index)}
          hidden={selectedIndex !== index}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: tabpanel with only static content should be focusable per ARIA APG tabs pattern
          tabIndex={0}
          className="max-w-[38rem] flex-1 animate-fade-in md:pl-10"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
};
