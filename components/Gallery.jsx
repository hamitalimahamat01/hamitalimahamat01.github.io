"use client";
import { useEffect, useState } from "react";
import SafeImage from "./SafeImage";

export default function Gallery({ events }) {
  const [current, setCurrent] = useState(null); // index de la photo ouverte
  const [failed, setFailed] = useState({});     // photos introuvables

  const available = events.filter((_, i) => !failed[i]).length;

  function step(d) {
    setCurrent((c) => {
      for (let k = 1; k <= events.length; k++) {
        const n = (((c + d * k) % events.length) + events.length) % events.length;
        if (!failed[n]) return n;
      }
      return c;
    });
  }

  // Clavier : Échap pour fermer, flèches pour naviguer ; le fond ne défile plus
  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setCurrent(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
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

  const open = current !== null ? events[current] : null;
  const stop = (e) => e.stopPropagation();

  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {events.map((e, i) => (
          <li key={e.title}>
            <button
              type="button"
              disabled={!!failed[i]}
              onClick={() => setCurrent(i)}
              aria-label={`Agrandir la photo : ${e.title}`}
              className="group block w-full text-left disabled:cursor-default"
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
              <p className="text-sm text-muted">{[e.date, e.place].filter(Boolean).join(", ")}</p>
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/85 p-4"
        >
          <img
            src={open.image}
            alt={`${open.title}, ${open.place}`}
            onClick={stop}
            className="max-h-[72vh] max-w-full rounded-md object-contain"
          />
          <div onClick={stop} className="text-center text-white">
            <p className="font-display text-2xl">{open.title}</p>
            <p className="text-sm text-white/70">
              {[open.date, open.place, open.role].filter(Boolean).join(", ")}
            </p>
          </div>
          <div onClick={stop} className="flex gap-3 text-sm text-white">
            {available > 1 && (
              <button
                type="button"
                onClick={() => step(-1)}
                className="rounded-md border border-white/30 px-4 py-2 hover:border-white"
              >
                Précédent
              </button>
            )}
            <button
              type="button"
              autoFocus
              onClick={() => setCurrent(null)}
              className="rounded-md border border-white/30 px-4 py-2 hover:border-white"
            >
              Fermer
            </button>
            {available > 1 && (
              <button
                type="button"
                onClick={() => step(1)}
                className="rounded-md border border-white/30 px-4 py-2 hover:border-white"
              >
                Suivant
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
