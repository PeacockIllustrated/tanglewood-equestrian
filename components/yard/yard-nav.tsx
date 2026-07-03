"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/*
  The preview's module navigation. Underline-grow on hover to match the main
  site's nav language; the active module holds a solid orange underline. On
  narrow screens the row scrolls sideways rather than wrapping.
*/
const LINKS = [
  { href: "/yard", label: "Overview" },
  { href: "/yard/extras", label: "Extras" },
  { href: "/yard/updates", label: "Updates" },
  { href: "/yard/diary", label: "Diary" },
  { href: "/yard/handover", label: "Handover" },
  { href: "/yard/door", label: "Stable door" },
] as const;

export function YardNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Preview modules" className="overflow-x-auto">
      <div className="flex min-w-max items-center gap-[26px]">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={[
                "group relative py-[14px] font-display text-[13.5px] font-medium tracking-[0.01em]",
                "transition-colors duration-300",
                active ? "text-orange" : "text-ink hover:text-orange",
              ].join(" ")}
            >
              {link.label}
              <span
                className={[
                  "absolute bottom-0 left-0 h-[2px] bg-orange transition-[width] duration-300 ease-out-quint",
                  active ? "w-full" : "w-0 group-hover:w-full",
                ].join(" ")}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
