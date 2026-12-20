"use client";
import { profile, projects, skills, education, events, approach, tr } from "@/data/content";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLang } from "@/components/LanguageProvider";
import ConvField from "@/components/ConvField";
import SafeImage from "@/components/SafeImage";
import Gallery from "@/components/Gallery";
import Avatar from "@/components/Avatar";

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-accent decoration-1 underline-offset-4 hover:decoration-2"
    >
      {children}
    </a>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-4 border-t border-line py-14 sm:py-20">
      <div className="grid gap-6 md:grid-cols-[12rem_1fr] md:gap-12">
        <h2 className="font-display text-3xl sm:text-4xl md:sticky md:top-8 md:self-start">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  const { lang, t } = useLang();
  const isAr = lang === "ar";
  const sep = isAr ? "، " : ", ";
  const name = isAr && profile.nameAr ? profile.nameAr : profile.name;
  const about = tr(profile.about, lang);
  const focus = tr(profile.focus, lang) || [];
  const hasProjects = projects.length > 0;

  const nav = [
    ...(hasProjects ? [["projets", t.nav.projects]] : []),
    ["competences", t.nav.skills],
    ...(events.length > 0 ? [["evenements", t.nav.events]] : []),
    ["apropos", t.nav.about],
    ["contact", t.nav.contact],
  ];

  return (
    <>
      <div data-field-host className="relative isolate overflow-hidden">
        <ConvField />
        <div className="wrap">
          <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 sm:py-6">
            <span className="flex min-w-0 items-center gap-3">
              <Avatar
                src={profile.photo}
                name={profile.name}
                position={profile.photoPosition}
                className="h-10 w-10 text-sm"
              />
              <span className="truncate font-display text-xl sm:text-2xl">{name}</span>
            </span>

            <nav className="no-scrollbar order-last flex w-full gap-6 overflow-x-auto whitespace-nowrap text-sm text-muted md:order-none md:w-auto">
              {nav.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="py-2 hover:text-ink">
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </header>

          <section className="hero-h flex flex-col justify-center pb-16 pt-10 sm:pb-24 sm:pt-12">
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
              <p className="mt-5 font-mono text-sm text-muted">{focus.join("  /  ")}</p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              {hasProjects && (
                <a
                  href="#projets"
                  className="rounded-md bg-accent px-6 py-3 text-center font-medium text-onaccent hover:opacity-90"
                >
                  {t.seeProjects}
                </a>
              )}
              <a
                href={tr(profile.cv, lang)}
                className="py-2 text-center font-medium underline decoration-line decoration-1 underline-offset-8 hover:decoration-accent sm:text-start"
              >
                {t.downloadCv}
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
          <Section id="projets" title={t.nav.projects}>
            <div className="divide-y divide-line">
              {projects.map((p, i) => {
                const title = tr(p.title, lang);
                return (
                  <article key={i} className="py-8 first:pt-0 last:pb-0 sm:py-10">
                    {p.image && (
                      <SafeImage
                        src={p.image}
                        alt={tr(p.imageAlt, lang) || `${t.preview} ${title}`}
                        className="mb-5 aspect-[2/1] w-full rounded-md border border-line object-cover sm:mb-6"
                      />
                    )}
                    <h3 className="font-display text-2xl leading-tight sm:text-3xl">{title}</h3>
                    <p className="mt-3 max-w-prose leading-relaxed text-muted">{tr(p.summary, lang)}</p>

                    {p.dataset && (
                      <p className="mt-4 text-sm">
                        <span className="text-muted">{t.dataset} : </span>
                        {tr(p.dataset, lang)}
                      </p>
                    )}

                    {p.results && p.results.length > 0 && (
                      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
                        {p.results.map((r, j) => (
                          <div key={j} className="flex gap-2">
                            <dt className="text-muted">{tr(r.label, lang)}</dt>
                            <dd className="font-medium">{tr(r.value, lang)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <p className="mt-4 font-mono text-sm text-muted">{p.stack.join(sep)}</p>

                    {(p.github || p.demo) && (
                      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                        {p.github && <ExternalLink href={p.github}>{t.code}</ExternalLink>}
                        {p.demo && <ExternalLink href={p.demo}>{t.demo}</ExternalLink>}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
            <p className="mt-10 text-sm font-medium">
              <ExternalLink href={profile.github}>{t.allRepos}</ExternalLink>
            </p>
          </Section>
        )}

        <Section id="competences" title={t.nav.skills}>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map((s, i) => (
              <div key={i}>
                <dt className="font-medium">{tr(s.group, lang)}</dt>
                <dd className="mt-2 font-mono text-sm leading-relaxed text-muted">
                  {s.items.map((item) => tr(item, lang)).join(sep)}
                </dd>
              </div>
            ))}
          </dl>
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
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {approach.map((a, i) => (
              <li key={i} className="border-t border-line pt-4">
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
          <p className="mt-8 flex gap-6 text-sm font-medium">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </p>
        </Section>
      </main>

      <footer className="wrap border-t border-line py-8 text-sm text-muted">
        {name}{sep}{tr(profile.location, lang)}
      </footer>
    </>
  );
}
