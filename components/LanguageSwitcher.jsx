"use client";
import { useLang } from "./LanguageProvider";

const OPTIONS = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "AR", name: "العربية" },
];

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t.langAria}
      dir="ltr"
      className="flex items-center rounded-full border border-line p-0.5 text-xs font-medium"
    >
      {OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          title={o.name}
          aria-pressed={lang === o.code}
          onClick={() => setLang(o.code)}
          className={`h-9 min-w-9 rounded-full px-2.5 sm:h-10 sm:min-w-10 ${
            lang === o.code ? "bg-accent text-onaccent" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
