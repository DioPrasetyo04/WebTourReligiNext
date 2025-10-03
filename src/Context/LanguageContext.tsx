"use client";
import { Lang, TranslationContent } from "@/interface/Language";
import contentIdTranslations from "../../public/resources/translation/id.json";
import contentEnTranslations from "../../public/resources/translation/en.json";
import { useEffect, useState } from "react";
import { languageContext } from "../Hooks/languageContext";

export function LanguageContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Record alternative dan responsibility key dan content
  const translations: Record<Lang, TranslationContent> = {
    id: contentIdTranslations,
    en: contentEnTranslations,
  };

  // default language
  const [defaultlang, setDefaultLang] = useState<Lang>("id");

  // content language berdasarkan translations key dan content
  const content = translations[defaultlang];

  // Set Default Content
  const handleChangeLanguage = () => {
    setDefaultLang((prevLang) => (prevLang === "id" ? "en" : "id"));
  };

  // Use Effect document language reload content
  useEffect(() => {
    document.documentElement.lang = defaultlang;
  }, [defaultlang]);

  return (
    <languageContext.Provider
      value={{
        currentLang: defaultlang,
        toogleLang: handleChangeLanguage,
        record: content,
      }}
    >
      {children}
    </languageContext.Provider>
  );
}
