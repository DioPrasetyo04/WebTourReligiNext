import { languageContextProps } from "@/interface/Language";
import { createContext, useContext } from "react";

export const languageContext = createContext<languageContextProps | undefined>(
  undefined
);

export function useLanguageContext() {
  const context = useContext(languageContext);
  if (context === undefined)
    throw new Error(
      "useLanguageContext must be used within a LanguageContextProvider"
    );
  return context;
}
