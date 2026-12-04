import { Link } from "@tanstack/react-router";
import { information } from "@/data/information";
export function InformationPage({ kind }: { kind: keyof typeof information }) {
  const content = information[kind];
  return (
    <div className="container">
      <header className="page-heading">
        <span className="mono text-primary">{content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.subtitle}</p>
      </header>
      <div className="reading-column information-body">
        {content.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        <Link className="read-link" to="/archive">
          ESPLORA L’ARCHIVIO ↗
        </Link>
      </div>
    </div>
  );
}
