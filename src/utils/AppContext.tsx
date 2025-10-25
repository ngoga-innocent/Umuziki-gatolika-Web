// src/context/AppContext.tsx
import React, { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import i18n from "./i18n";

// 1️⃣ Define a Type for the context
export interface AppContextType {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
}

// 2️⃣ Create the context with a safe default value (undefined)
export const AppContext = createContext<AppContextType | any>(undefined);

// 3️⃣ Create the Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [language, setLanguage] = useState(localStorage.getItem("language") || "en");

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }, [language]);

  const value: AppContextType = { theme, setTheme, language, setLanguage };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
