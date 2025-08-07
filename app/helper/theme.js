"use client";
import { useEffect } from "react";

const verifytheme = () => {
  useEffect(() => {
    const isSystemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    if (isSystemDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);
};

export default function ThemeProvider({ children }) {
  verifytheme();

  return <>{children}</>;
}
