"use client";
import { useEffect } from "react";
import { generateThemeCSS } from "./styleGenerator";

export const ThemeProvider = ({ theme, children }: any) => {
  useEffect(() => {
    let style = document.getElementById("theme-style");

    if (!style) {
      style = document.createElement("style");
      style.id = "theme-style";
      document.head.appendChild(style);
    }

    style.innerHTML = generateThemeCSS(theme);
    document.body.setAttribute("data-theme", theme.name);
  }, [theme]);

  return children;
};