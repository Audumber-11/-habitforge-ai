"use client";

import { useEffect, type ReactNode } from "react";
import { useUIStore } from "@/store/ui-store";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme, setTheme } = useUIStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return <>{children}</>;
}
