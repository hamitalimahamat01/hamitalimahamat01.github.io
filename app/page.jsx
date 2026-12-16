import { profile, projects, skills } from "@/data/content";
import ThemeToggle from "@/components/ThemeToggle";

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-accent">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <header className="flex items-center justify-between py-6">
        <span className="font-display text-lg font-semibold">{profile.name}</span>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a href="#projets" className="hover:text-ink">Projets</a>
          <a href="#competences" className="hover:text-ink">Compétences</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
          <ThemeToggle />
        </nav>
      </header>

      <main>
        {/* Accueil */}
        <section className="pb-20 pt-24 sm:pt-32">
          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            <span className="detect" data-label="data_scientist 0.98">{profile.name}</span>
          </h1>
          <p className="mt-10 font-display text-xl font-medium sm:text-2xl">{profile.role}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projets" className="rounded bg-accent px-5 py-2.5 font-medium text-onaccent hover:opacity-90">
              Voir mes projets
            </a>
            <a href={profile.cv} className="rounded border border-line px-5 py-2.5 font-medium hover:border-accent">
              Télécharger mon CV
            </a>
          </div>
        </section>

        {/* Projets */}
        <section id="projets" className="scroll-mt-8 py-16">
          <h2 className="font-display text-3xl font-semibold">Projets</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {projects.map((p) => (
              <li key={p.title} className="py-8">
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={`Aperçu du projet ${p.title}`} className="mb-5 w-full rounded border border-line" />
                )}
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 max-w-prose leading-relaxed text-muted">{p.summary}</p>
                <p className="mt-3 font-medium">{p.results}</p>
                <p className="mt-3 text-sm text-muted">{p.stack.join(", ")}</p>
                <p className="mt-4 flex gap-5 text-sm font-medium">
                  {p.github && <ExternalLink href={p.github}>Code sur GitHub</ExternalLink>}
                  {p.demo && <ExternalLink href={p.demo}>Essayer la démo</ExternalLink>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Compétences */}
        <section id="competences" className="scroll-mt-8 py-16">
          <h2 className="font-display text-3xl font-semibold">Compétences</h2>
          <dl className="mt-8 space-y-5">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-medium">{s.group}</dt>
                <dd className="text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* À propos */}
        <section id="apropos" className="scroll-mt-8 py-16">
          <h2 className="font-display text-3xl font-semibold">À propos</h2>
          <div className="mt-8 max-w-prose space-y-4 leading-relaxed text-muted">
            {profile.about.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-8 py-16">
          <h2 className="font-display text-3xl font-semibold">Contact</h2>
          <p className="mt-6 text-muted">Un poste, un stage, un projet ? Écrivez-moi.</p>
          <a href={`mailto:${profile.email}`} className="mt-3 inline-block font-display text-2xl font-semibold underline decoration-accent decoration-2 underline-offset-8 sm:text-3xl">
            {profile.email}
          </a>
          <p className="mt-6 flex gap-5 text-sm font-medium">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </p>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-sm text-muted">
        {profile.name}, {profile.location}
      </footer>
    </div>
  );
}
