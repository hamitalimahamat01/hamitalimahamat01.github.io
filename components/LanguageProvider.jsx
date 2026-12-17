"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { LANGS, ui, profile, tr } from "@/data/content";

const LangContext = createContext({ lang: "fr", setLang: () => {}, t: ui.fr });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("fr"); // français par défaut

  // Retrouve la langue choisie lors d'une précédente visite
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved && LANGS.includes(saved)) setLangState(saved);
    } catch (e) {}
  }, []);

  // Applique la langue, le sens d'écriture (droite-à-gauche pour l'arabe) et le titre de l'onglet
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    const name = lang === "ar" && profile.nameAr ? profile.nameAr : profile.name;
    document.title = `${name} - ${tr(profile.role, lang)}`;
  }, [lang]);

  function setLang(next) {
    setLangState(next);
    try { localStorage.setItem("lang", next); } catch (e) {}
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t: ui[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
