import { createContext, useContext, useState, ReactNode } from "react";

type Language = "mr" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
  t: (mr: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>("mr");

  const toggleLanguage = () => setLang((prev) => (prev === "mr" ? "en" : "mr"));
  const t = (mr: string, en: string) => (lang === "mr" ? mr : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
