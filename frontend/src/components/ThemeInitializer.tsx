import { useEffect } from "react";
import { useThemeStore } from "../utils/store/useThemeStore";

export function ThemeInitializer() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.toggle("dark", theme === "dark");
    htmlElement.style.colorScheme = theme;
  }, [theme]);

  return null;
}
