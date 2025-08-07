"use client";

import { useEffect, useState } from "react";
import { Switch } from "antd";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <Switch
      checkedChildren="Dark"
      unCheckedChildren="Light"
      checked={isDark}
      onChange={(checked) => setIsDark(checked)}
      className="p-2"
    />
  );
}
