import { NavLink } from "react-router";
import type { NavigationTab } from "../types/navigation";

const tabs: NavigationTab[] = [
  { path: "/arena", label: "Benchmark Arena" },
  { path: "/metrics", label: "Pipeline Metrics" },
  { path: "/history", label: "Batch History" },
  { path: "/specs", label: "Architecture Specs" },
];

export function NavigationTabBar() {
  return (
    <nav
      className="flex overflow-x-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden"
      aria-label="Navigation Bar"
    >
      <div
        role="tablist"
        className="
          inline-flex
          min-w-max
          items-center
          gap-1
          rounded-2xl
          p-1
          border
          border-black/8
          bg-black/2.5
          dark:border-white/8
          dark:bg-white/[0.035]
        "
      >
        {tabs.map((tab) => {
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              type="button"
              role="tab"
              className={({ isActive }) => `
                inline-flex items-center whitespace-nowrap border rounded-xl py-2 px-4 
                text-md
                font-medium
                transition-all
                duration-200
                active:scale-[0.98]
                ${
                  isActive
                    ? `border-black/0.5
                      bg-white
                      text-[#202428]
                      shadow-[0_3px_12px_rgba(32,35,38,0.08)]
                      dark:border-white/10
                      dark:bg-white/10
                      dark:text-white`
                    : `border-transparent
                      text-slate-500
                      hover:bg-white/70
                      hover:border-black/15
                      hover:text-[#202428]
                      dark:text-white/50
                      dark:hover:bg-white/6
                      dark:hover:text-white`
                }
              `}
            >
              {tab.label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
