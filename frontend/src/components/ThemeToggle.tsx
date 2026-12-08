import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../utils/store/useThemeStore";

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="
        inline-flex h-9 w-9
        items-center justify-center
        rounded-xl
        border border-slate-300
        bg-white
        text-slate-600
        transition-colors
        hover:bg-slate-200
        hover:text-indigo-800

        dark:border-slate-600
        dark:bg-white/6
        dark:text-white
        dark:hover:bg-white/12
        dark:hover:text-orange-400
      "
    >
      {isDark ? (
        <Sun aria-hidden="true" size={16} />
      ) : (
        <Moon aria-hidden="true" size={16} />
      )}
    </button>
  );
}
