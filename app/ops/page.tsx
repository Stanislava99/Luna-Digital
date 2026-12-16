import { GENERAL_LINKS, report, type Health } from "@/lib/ops";

export const dynamic = "force-dynamic";

const LABEL: Record<Health, string> = { ok: "Working", warn: "Needs a look", down: "Down", unknown: "Unknown" };

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
};

export default async function Ops() {
  const rows = await report();
  const down = rows.filter((r) => r.health === "down").length;
  const warn = rows.filter((r) => r.health === "warn").length;

  return (
    <main className="ops">
      <header className="ops__head">
        <div>
          <h1>Luna ops</h1>
          <p>Checked {new Date().toLocaleString("en-GB", { timeZone: "Europe/Skopje" })} · refreshes every minute</p>
        </div>
        <p className={`ops__sum ops__sum--${down ? "down" : warn ? "warn" : "ok"}`}>
          {down ? `${down} down` : warn ? `${warn} need a look` : "All working"}
        </p>
      </header>

      <section className="ops__grid">
        {rows.map(({ project, site, deploy, health, notes }) => (
          <article className={`card card--${health}`} key={project.name}>
            <div className="card__top">
              <h2>{project.name}</h2>
              <span className={`badge badge--${health}`}>{LABEL[health]}</span>
            </div>
            <dl>
              {site && (<><dt>Site</dt><dd>{site.status ?? "no answer"} · {(site.ms / 1000).toFixed(2)}s</dd></>)}
              {deploy && "state" in deploy && (
                <>
                  <dt>Last deploy</dt>
                  <dd><a href={deploy.link} target="_blank" rel="noopener">{deploy.state.toLowerCase()}</a> · {ago(deploy.created)}{deploy.branch && ` · ${deploy.branch}`}</dd>
                  {deploy.message && (<><dt>Commit</dt><dd className="card__msg">{deploy.message}</dd></>)}
                  {!project.url && (<><dt>Preview</dt><dd><a href={deploy.url} target="_blank" rel="noopener">latest build ↗</a></dd></>)}
                </>
              )}
            </dl>
            {notes.length > 0 && <ul className="card__notes">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}
            <nav className="card__links">
              {project.links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener">{label}</a>)}
            </nav>
          </article>
        ))}
      </section>

      <section className="ops__general">
        <h2>Everything else</h2>
        <nav className="card__links">
          {GENERAL_LINKS.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener">{label}</a>)}
        </nav>
      </section>
    </main>
  );
}
