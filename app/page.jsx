import { profile, projects, skills, education, events } from "@/data/content";
import ThemeToggle from "@/components/ThemeToggle";
import ConvField from "@/components/ConvField";
import SafeImage from "@/components/SafeImage";
import Gallery from "@/components/Gallery";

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
    <section id={id} className="scroll-mt-4 border-t border-line py-20">
      <div className="grid gap-8 md:grid-cols-[12rem_1fr] md:gap-12">
        <h2 className="font-display text-4xl md:sticky md:top-8 md:self-start">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div data-field-host className="relative isolate overflow-hidden">
        <ConvField />
        <div className="mx-auto max-w-5xl px-6">
          <header className="flex items-center justify-between py-6">
            <span className="font-display text-2xl">{profile.name}</span>
            <nav className="flex items-center gap-6 text-sm text-muted">
              <a href="#projets" className="hover:text-ink">Projets</a>
              <a href="#competences" className="hidden hover:text-ink md:inline">Compétences</a>
              <a href="#evenements" className="hidden hover:text-ink md:inline">Événements</a>
              <a href="#apropos" className="hidden hover:text-ink md:inline">À propos</a>
              <a href="#contact" className="hover:text-ink">Contact</a>
              <ThemeToggle />
            </nav>
          </header>

          <section className="flex min-h-[78vh] flex-col justify-center pb-24 pt-12">
            {profile.available && (
              <p className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-kernel" aria-hidden="true" />
                {profile.availableText}
              </p>
            )}
            <h1 className="font-display text-6xl leading-[0.95] tracking-tight sm:text-8xl">
              {profile.name}
            </h1>
            <p className="mt-8 text-xl sm:text-2xl">{profile.role}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#projets"
                className="rounded-md bg-accent px-6 py-3 font-medium text-onaccent hover:opacity-90"
              >
                Voir mes projets
              </a>
              <a
                href={profile.cv}
                className="font-medium underline decoration-line decoration-1 underline-offset-8 hover:decoration-accent"
              >
                Télécharger mon CV
              </a>
            </div>
          </section>
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 hidden font-mono text-xs text-muted sm:block"
        >
          convolution 3×3, pas 1
        </p>
      </div>

      <main className="mx-auto max-w-5xl px-6">
        <Section id="projets" title="Projets">
          <div className="divide-y divide-line">
            {projects.map((p) => (
              <article key={p.title} className="py-10 first:pt-0 last:pb-0">
                {p.image && (
                  <SafeImage
                    src={p.image}
                    alt={p.imageAlt || `Aperçu du projet ${p.title}`}
                    className="mb-6 aspect-[2/1] w-full rounded-md border border-line object-cover"
                  />
                )}
                <h3 className="font-display text-3xl leading-tight">{p.title}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{p.summary}</p>
                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm">
                  {p.results.map((r) => (
                    <div key={r.label} className="flex gap-2">
                      <dt className="text-muted">{r.label}</dt>
                      <dd className="font-medium">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 font-mono text-sm text-muted">{p.stack.join(", ")}</p>
                <p className="mt-5 flex gap-6 text-sm font-medium">
                  {p.github && <ExternalLink href={p.github}>Code sur GitHub</ExternalLink>}
                  {p.demo && <ExternalLink href={p.demo}>Essayer la démo</ExternalLink>}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="competences" title="Compétences">
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-medium">{s.group}</dt>
                <dd className="mt-2 font-mono text-sm leading-relaxed text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {events.length > 0 && (
          <Section id="evenements" title="Événements">
            <Gallery events={events} />
          </Section>
        )}

        <Section id="apropos" title="À propos">
          <div className="max-w-prose space-y-4 text-lg leading-relaxed text-muted">
            {profile.about.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <ol className="mt-12 space-y-8 border-l border-line pl-6">
            {education.map((e) => (
              <li key={e.title} className="relative">
                <span className="absolute -left-[29px] top-2 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <p className="font-mono text-sm text-muted">{e.period}</p>
                <p className="mt-1 text-lg font-medium">{e.title}</p>
                <p className="text-muted">{e.place}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-lg text-muted">Un poste, un stage, un projet ? Écrivez-moi.</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block break-all font-display text-4xl underline decoration-accent decoration-1 underline-offset-8 hover:decoration-2 sm:text-6xl"
          >
            {profile.email}
          </a>
          <p className="mt-8 flex gap-6 text-sm font-medium">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </p>
        </Section>
      </main>

      <footer className="mx-auto max-w-5xl border-t border-line px-6 py-8 text-sm text-muted">
        {profile.name}, {profile.location}
      </footer>
    </>
  );
}
