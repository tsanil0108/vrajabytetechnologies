import { guides } from "../data/guides";
import { catalog, pagePath } from "../catalog";
export default function Guide({ guide }) {
  const service = catalog.find((r) => r[2] === guide.service);
  return (
    <div id="home" className="detail">
      <header>
        <div className="wrap bar">
          <a className="brand" href="/">
            <img
              src="/vrajabyte.webp"
              width="100"
              height="100"
              alt="VrajaByte Technologies"
            />
          </a>
          <a href="/#workflows" className="return">
            All guides
          </a>
          <a className="btn" href={pagePath(service) + "#pricing"}>
            Get a quote
          </a>
        </div>
      </header>
      <main>
        <article>
          <div className="detailTop">
            <div className="wrap">
              <a href="/">Home</a> / <a href="/#workflows">Guides</a> /{" "}
              {guide.label}
              <h1>{guide.title}</h1>
              <p>{guide.summary}</p>
            </div>
          </div>
          <div className="guideBody">
            <h2>{guide.heading}</h2>
            <p>{guide.scenario}</p>
            {guide.steps.map(([n, s], i) => (
              <div key={n} className="guideStep">
                <b>0{i + 1}</b>
                <div>
                  <h3>{n}</h3>
                  <p>{s}</p>
                </div>
              </div>
            ))}
            <aside>
              <strong>Example</strong>
              <p>{guide.example}</p>
            </aside>
            <h3>What to prepare</h3>
            <p>{guide.check}</p>
            <a className="btn" href={pagePath(service)}>
              {service[3]} ↗
            </a>
            {guide.source && (
              <p className="further">
                Further reading ·{" "}
                <a href={guide.source[1]}>{guide.source[0]} ↗</a>
              </p>
            )}
          </div>
        </article>
        <div className="wrap guideLinks">
          <h3>More guides</h3>
          {guides
            .filter((g) => g !== guide)
            .map((g) => (
              <a key={g.path} href={g.path}>
                {g.title} ↗
              </a>
            ))}
        </div>
      </main>
      <footer className="wrap bar">
        <a href="/">VrajaByte Technologies</a>
        <a href="/#contact">Contact us ↗</a>
      </footer>
    </div>
  );
}
