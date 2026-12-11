"use client";

import Button from "@/components/ui/Button";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { ArrowDownIcon } from "@/icons";
import { useEffect, useState } from "react";

const cvLinks: { label: string; href: string }[] = [
  {
    label: "Frontend Developer",
    href: "https://drive.google.com/file/d/1-dBD8U2dGrxUwqt91-4YbEt_s0xv-jt4/view",
  },
  {
    label: "Full Stack Developer",
    href: "https://drive.google.com/file/d/1c2yZJf0GhwTLv8Dq1yx5xe1dW00fLMqY/view",
  },
  {
    label: "Backend Developer",
    href: "https://drive.google.com/file/d/1qaliwbKmzXjoooE5hgmiot8mMuQV8t55/view",
  },
];

export default function CvMenu() {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClick<HTMLDivElement>(() => setOpen(false));

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div ref={ref} className="relative w-full sm:w-auto">
      <Button
        aria_label="View CV"
        onClick={() => setOpen((prev) => !prev)}
        size="cta"
        fullWidth={false}
        font="w-full! justify-between sm:w-auto!"
      >
        View CV
        <ArrowDownIcon
          className={`size-4 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </Button>

      <div
        className={`bg-secondary border-primary/20 absolute top-full left-0 z-20 mt-2 grid w-full origin-top rounded-md border shadow-lg transition-all duration-300 sm:left-auto sm:right-0 sm:w-60 ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul
          role="menu"
          aria-label="Choose a CV to view"
          className="overflow-hidden py-1.5"
        >
          {cvLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setOpen(false)}
                title={`View ${label} CV`}
                aria-label={`View ${label} CV`}
                className="text-light/80 hover:bg-primary/10 hover:text-primary block px-4 py-2.5 text-sm font-medium transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
