"use client";

import Link from "next/link";
import { type ReactNode, useRef, useState } from "react";
import { LINKS } from "@/data/links";

const MOBILE_MENU_ID = "mobile-nav-menu";

/**
 * Fullscreen mobile menu on a native modal <dialog>: the browser provides the
 * focus trap (inert background), Escape to close, and focus return to the
 * opener. Enter/exit animations are CSS (see globals.css).
 */
export const MobileMenu = ({ cvButton }: { cvButton: ReactNode }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls={MOBILE_MENU_ID}
        className="-m-2.5 flex h-11 w-11 cursor-pointer items-center justify-center text-gray-100 transition-all duration-100 hover:text-gray-400"
        onClick={open}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        id={MOBILE_MENU_ID}
        aria-label="Navigation menu"
        className="mobile-menu z-[999] bg-gray-900"
        onClose={() => setIsOpen(false)}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          className="absolute right-[1.375rem] top-[1.375rem] flex h-11 w-11 items-center justify-center text-gray-100 transition-all duration-100 hover:text-gray-400"
          onClick={close}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
          </svg>
        </button>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-col items-center space-y-6"
        >
          {[
            ...LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-bold text-gray-100 transition-all duration-100 hover:text-gray-400"
                onClick={close}
              >
                {link.label}
              </Link>
            )),
            cvButton,
          ].map((item, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
              key={index}
              className="mobile-menu-item"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {item}
            </div>
          ))}
        </nav>
      </dialog>
    </>
  );
};
