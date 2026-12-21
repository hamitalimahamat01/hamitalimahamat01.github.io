"use client";
import { useEffect, useState } from "react";
import { profile, projects, skills, education, events, approach, tr } from "@/data/content";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLang } from "@/components/LanguageProvider";
import ConvField from "@/components/ConvField";
import SafeImage from "@/components/SafeImage";
import Gallery from "@/components/Gallery";
import Avatar from "@/components/Avatar";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  CopyIcon,
  CheckIcon,
  ArrowUpIcon,
} from "@/components/Icons";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:border-accent";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-onaccent hover:opacity-90";
const iconBtn =
  "flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted hover:border-accent hover:text-ink";

function Section({ id, title, intro, wide = false, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-14 sm:py-20">
      {wide ? (
        <div>
          <div data-reveal className="max-w-2xl">
            <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
            {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
          </div>
          <div className="mt-10 sm:mt-12">{children}</div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[12rem_1fr] md:gap-12">
          <h2 className="font-display text-3xl sm:text-4xl md:sticky md:top-24 md:self-start">{title}</h2>
          <div data-reveal className="min-w-0">{children}</div>
        </div>
      )}
    </section>
  );
}

function ProjectCard({ p, featured, lang, t }) {
  const title = tr(p.title, lang);
  const results = p.results || [];
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition duration-300 hover:border-accent hover:shadow-xl motion-safe:hover:-translate-y-1 ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <div className={`relative aspect-[16/9] overflow-hidden ${featured ? "lg:aspect-auto lg:min-h-[22rem]" : ""}`}>
        <div className="pixel-bg absolute inset-0" aria-hidden="true" />
        {p.image && (
          <SafeImage
            src={p.image}
            alt={tr(p.imageAlt, lang) || `${t.preview} ${title}`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl leading-tight sm:text-3xl">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{tr(p.summary, lang)}</p>

        {p.dataset && (
          <p className="mt-4 text-sm">
            <span className="text-muted">{t.dataset} : </span>
            {tr(p.dataset, lang)}
          </p>
        )}

        {results.length > 0 && (
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
            {results.map((r, j) => (
              <div key={j} className="flex gap-2">
                <dt className="text-muted">{tr(r.label, lang)}</dt>
                <dd className="font-medium">{tr(r.value, lang)}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>

        {(p.github || p.demo) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className={btn}>
                <GitHubIcon size={16} />
                {t.code}
              </a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                {t.demo}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CopyEmail({ email, t }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch (e) {}
  }

  return (
    <button type="button" onClick={copy} className={btn}>
      {done ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      <span aria-live="polite">{done ? t.copied : t.copyEmail}</span>
    </button>
  );
}

export default function Home() {
  const { lang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const isAr = lang === "ar";
  const sep = isAr ? "، " : ", ";
  const name = isAr && profile.nameAr ? profile.nameAr : profile.name;
  const about = tr(profile.about, lang);
  const focus = tr(profile.focus, lang) || [];
  const hasProjects = projects.length > 0;
  const featuredFirst = projects.length % 2 === 1;

  const nav = [
    ...(hasProjects ? [["projets", t.nav.projects]] : []),
    ["competences", t.nav.skills],
    ...(events.length > 0 ? [["evenements", t.nav.events]] : []),
    ["apropos", t.nav.about],
    ["contact", t.nav.contact],
  ];

  // Ombre de la barre de navigation + retour à « aucune section active » en haut de page
  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 300) setActive("");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section active dans le menu
  useEffect(() => {
    const ids = ["projets", "competences", "evenements", "apropos", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Apparition douce des blocs situés plus bas que l'écran.
  // Sans JavaScript, ou si l'utilisateur réduit les animations, tout reste visible.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal");
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);

  return (
    <div id="top">
      <header
        className={`header-bar z-40 border-b transition-colors md:sticky md:top-0 ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
        <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <Avatar
              src={profile.photo}
              name={profile.name}
              position={profile.photoPosition}
              className="h-9 w-9 text-sm"
            />
            <span className="truncate font-display text-xl sm:text-2xl">{name}</span>
          </a>

          <nav
            aria-label={t.navAria}
            className="no-scrollbar order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm md:order-none md:w-auto"
          >
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`border-b-2 py-2 ${
                  active === id ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div data-field-host className="relative isolate overflow-hidden">
        <ConvField />
        <div className="wrap">
          <section className="hero-h flex flex-col justify-center pb-16 pt-12 sm:pb-24 sm:pt-16">
            {profile.available && (
              <p className="mb-6 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted sm:mb-8">
                <span className="h-2 w-2 shrink-0 rounded-full bg-kernel" aria-hidden="true" />
                {tr(profile.availableText, lang)}
              </p>
            )}

            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <Avatar
                src={profile.photo}
                name={profile.name}
                alt={`${t.photoAlt} ${name}`}
                position={profile.photoPosition}
                className="h-24 w-24 text-3xl ring-2 ring-accent ring-offset-4 ring-offset-bg sm:h-32 sm:w-32 sm:text-4xl"
              />
              <div className="min-w-0">
                <h1 className="break-words font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
                  {name}
                </h1>
                {/* Nom en petit arabe quand la page est en français ou en anglais */}
                {!isAr && profile.nameAr && (
                  <p lang="ar" dir="rtl" className="mt-3 w-fit font-arabic text-xl text-muted sm:text-2xl">
                    {profile.nameAr}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-8 text-lg sm:text-2xl">{tr(profile.role, lang)}</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
              {tr(profile.tagline, lang)}
            </p>

            {focus.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {focus.map((f) => (
                  <li key={f}>
                    <a
                      href="#competences"
                      className="inline-block rounded-full border border-line px-3.5 py-1.5 text-sm text-muted hover:border-accent hover:text-ink"
                    >
                      {f}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
              {hasProjects && (
                <a
                  href="#projets"
                  className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 font-medium text-onaccent hover:opacity-90"
                >
                  {t.seeProjects}
                </a>
              )}
              <a
                href={tr(profile.cv, lang)}
                download
                className="inline-flex items-center justify-center gap-2 rounded-md border border-line px-6 py-3 font-medium hover:border-accent"
              >
                <DownloadIcon size={18} />
                {t.downloadCv}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
                <GitHubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                <LinkedInIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label={t.emailAria} className={iconBtn}>
                <MailIcon />
              </a>
            </div>
          </section>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 end-6 hidden font-mono text-xs text-muted sm:block"
        >
          {t.caption}
        </p>
      </div>

      <main className="wrap">
        {hasProjects && (
          <Section id="projets" title={t.nav.projects} intro={t.projectsIntro} wide>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => {
                const featured = featuredFirst && i === 0;
                return (
                  <div key={i} data-reveal className={featured ? "md:col-span-2" : ""}>
                    <ProjectCard p={p} featured={featured} lang={lang} t={t} />
                  </div>
                );
              })}
            </div>
            <p className="mt-10">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}>
                <GitHubIcon size={16} />
                {t.allRepos}
              </a>
            </p>
          </Section>
        )}

        <Section id="competences" title={t.nav.skills} intro={t.skillsIntro} wide>
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((s, i) => {
              const last = skills.length % 2 === 1 && i === skills.length - 1;
              return (
                <div key={i} data-reveal className={last ? "sm:col-span-2" : ""}>
                  <div className="h-full rounded-lg border border-line bg-surface p-5 sm:p-6">
                    <h3 className="font-medium">{tr(s.group, lang)}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.items.map((item, j) => (
                        <li
                          key={j}
                          className="rounded-md border border-line px-2.5 py-1 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-ink"
                        >
                          {tr(item, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {events.length > 0 && (
          <Section id="evenements" title={t.nav.events}>
            <Gallery events={events} />
          </Section>
        )}

        <Section id="apropos" title={t.nav.about}>
          <div className="max-w-prose space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {about.map((text, i) => <p key={i}>{text}</p>)}
          </div>

          <h3 className="mt-14 font-display text-2xl">{t.approachTitle}</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {approach.map((a, i) => (
              <li key={i} className="rounded-lg border border-line bg-surface p-5">
                <p className="font-medium">{tr(a.title, lang)}</p>
                <p className="mt-1 leading-relaxed text-muted">{tr(a.text, lang)}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 font-display text-2xl">{t.educationTitle}</h3>
          <ol className="mt-6 space-y-8 border-s border-line ps-6">
            {education.map((e, i) => (
              <li key={i} className="relative">
                <span className="absolute start-[-29px] top-2 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <p className="font-mono text-sm text-muted">{e.period}</p>
                <p className="mt-1 text-lg font-medium">{tr(e.title, lang)}</p>
                <p className="text-muted">{tr(e.place, lang)}</p>
                {e.description && (
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{tr(e.description, lang)}</p>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title={t.nav.contact}>
          <p className="text-base text-muted sm:text-lg">{t.contactIntro}</p>
          <a
            href={`mailto:${profile.email}`}
            dir="ltr"
            lang="en"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            className="mt-4 inline-block break-all text-3xl underline decoration-accent decoration-1 underline-offset-8 hover:decoration-2 sm:text-5xl lg:text-6xl"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmail email={profile.email} t={t} />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}>
              <GitHubIcon size={16} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
          <span>{name}{sep}{tr(profile.location, lang)}</span>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-ink">
            <ArrowUpIcon size={16} />
            {t.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
