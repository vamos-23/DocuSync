import OnboardingBanner from "../components/OnboardingBanner";
import { StatusPill } from "../components/StatusPill";
import { ThemeToggle } from "../components/ThemeToggle";
import { headingText } from "../utils/styles/fontStyles";
import { NavigationTabBar } from "./NavigationTabBar";
import { Outlet } from "react-router";

export function DashboardLayout() {
  return (
    <div
      className="
        min-h-screen
        bg-[#F4F4F1]
        text-[#202326]
        transition-colors duration-200
        dark:bg-[#111417]
        dark:text-[#F2F3F3]
      "
    >
      <header
        className="
        sticky min-h-20 top-0 z-50
        border-b border-black/15
        bg-[rgba(250,250,247,0.96)]
        shadow-[0_4px_24px_rgba(32,35,38,0.06)]
        backdrop-blur-xl
        dark:border-white/9
        dark:bg-[rgba(17,20,23,0.97)]
        dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]
        px-8
      "
      >
        <div className="my-auto flex max-w-350 items-center justify-between gap-y-1 py-3">
          <div className="flex items-center justify-between gap-5">
            <div className="items-center flex py-3">
              <img
                src="/src/assets/docusync-favicon.png"
                className="mt-1 h-9 w-9 object-contain"
              />

              <span
                className={`
              ${headingText}
              text-[#202428]
              dark:text-[#F1F2EE]
            `}
              >
                DOCU
                <span className="text-[#687078] dark:text-white/50">SYNC</span>
              </span>
            </div>
            <NavigationTabBar />
          </div>

          <div className="items-center flex gap-3 px-4">
            <StatusPill title="DB" />
            <StatusPill title="Redis" />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main
        className="
          mx-auto
          w-full
          max-w-370
          px-10
          py-7
          sm:px-6
          sm:py-8
          lg:px-8
        "
      >
        <OnboardingBanner />
        <Outlet />
      </main>
    </div>
  );
}
