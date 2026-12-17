"use client";
import { useEffect, useState } from "react";
import SafeImage from "./SafeImage";
import { useLang } from "./LanguageProvider";
import { tr } from "@/data/content";

export default function Gallery({ events }) {
  const { lang, t } = useLang();
  const [current, setCurrent] = useState(null); // index de la photo ouverte
  const [failed, setFailed] = useState({});     // photos introuvables

  const sep = lang === "ar" ? "، " : ", ";
  const items = events.map((e) => ({
    title: tr(e.title, lang),
    date: tr(e.date, lang),
    place: tr(e.place, lang),
    role: tr(e.role, lang),
    image: e.image,
  }));
  const available = items.filter((_, i) => !failed[i]).length;

  function step(d) {
    setCurrent((c) => {
      for (let k = 1; k <= items.length; k++) {
        const n = (((c + d * k) % items.length) + items.length) % items.length;
        if (!failed[n]) return n;
      }
      return c;
    });
  }

  // Clavier : Échap pour fermer, flèches pour naviguer (inversées en arabe) ; le fond ne défile plus
  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => {
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "Escape") setCurrent(null);
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, failed]);

  const open = current !== null ? items[current] : null;
  const stop = (e) => e.stopPropagation();
  const btn = "rounded-md border border-white/30 px-4 py-3 hover:border-white";

  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {items.map((e, i) => (
          <li key={i}>
            <button
              type="button"
              disabled={!!failed[i]}
              onClick={() => setCurrent(i)}
              aria-label={`${t.enlarge} : ${e.title}`}
              className="group block w-full text-start disabled:cursor-default"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-line bg-line group-hover:border-accent">
                <SafeImage
                  src={e.image}
                  alt={`${e.title}, ${e.place}`}
                  className="h-full w-full object-cover"
                  onFail={() => setFailed((f) => ({ ...f, [i]: true }))}
                  fallback={
                    <div className="flex h-full items-end p-5 font-display text-2xl leading-tight text-muted">
                      {e.title}
                    </div>
                  }
                />
              </div>
              <p className="mt-3 font-medium">{e.title}</p>
              <p className="text-sm text-muted">{[e.date, e.place].filter(Boolean).join(sep)}</p>
              {e.role && <p className="mt-1 font-mono text-xs text-muted">{e.role}</p>}
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setCurrent(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85"
        >
          <div className="flex min-h-full flex-col items-center justify-center gap-4 p-4">
            <img
              src={open.image}
              alt={`${open.title}, ${open.place}`}
              onClick={stop}
              className="max-h-[70vh] max-w-full rounded-md object-contain"
            />
            <div onClick={stop} className="text-center text-white">
              <p className="font-display text-2xl">{open.title}</p>
              <p className="text-sm text-white/70">
                {[open.date, open.place, open.role].filter(Boolean).join(sep)}
              </p>
            </div>
            <div onClick={stop} className="flex flex-wrap justify-center gap-3 text-sm text-white">
              {available > 1 && (
                <button type="button" onClick={() => step(-1)} className={btn}>
                  {t.prev}
                </button>
              )}
              <button type="button" autoFocus onClick={() => setCurrent(null)} className={btn}>
                {t.close}
              </button>
              {available > 1 && (
                <button type="button" onClick={() => step(1)} className={btn}>
                  {t.next}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
