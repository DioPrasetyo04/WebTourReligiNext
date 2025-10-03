export type Lang = "id" | "en";
export interface TranslationContent {
  [key: string]: any;
}
export interface languageContextProps {
  currentLang: Lang;
  toogleLang: () => void;
  record: TranslationContent;
}
