import { useEstimate } from "../data/preferences";
import Films from "../features/portfolio/Films";
import { catalog, groups, pagePath } from "../catalog.js";
import { projects, images, urls } from "../data/portfolio";
import Contact from "../components/Contact";
import Quote from "../features/quote/Quote";
import { wa, services, toggleSelection } from "../features/quote/pricing";
import { useRef } from "react";
import { price } from "../features/quote/pricing";
import { Artwork } from "../Showcase";
import { GuideLinks } from "../features/solutions/Workflow";
export default function ServicePage({ entry }) {
  const [group, item, , title, summary, example, features, work] = entry;
  const quote = useRef(null);
  const chosen = groups[group][2][item];
  const [selected, set] = useEstimate([chosen[0]]);
  const project = projects[work];
  const shot = images["./assets/work" + work + ".webp"];
  return (
    <div id="home" className="detail">
      <header>
        <div className="wrap bar">
          <a className="brand" href="/">
            <img
              src="/vrajabyte.webp"
              alt="VrajaByte Technologies"
              width="100"
              height="100"
            />
          </a>
          <a className="return" href="/#services">
            All services
          </a>
          <button className="btn" onClick={() => quote.current.open(chosen[0])}>
            Get a quote ↗
          </button>
        </div>
      </header>
      <main>
        <div className="detailTop">
          <div className="wrap">
            <a className="back" href="/">
              Home
            </a>{" "}
            / <a href="/#services">Services</a> / {groups[group][0]}
            <h1>{title}</h1>
            <p>{summary}</p>
            <button
              className="btn"
              onClick={() => quote.current.open(chosen[0])}
            >
              {chosen[1] === null ? "Custom quote" : "From " + price(chosen)} ↗
            </button>{" "}
            <a
              className="btn outline"
              href={entry[2] === "ai-video-production" ? "#films" : "#contact"}
            >
              {entry[2] === "ai-video-production"
                ? "Watch client films ↓"
                : "Discuss your project ↗"}
            </a>
          </div>
        </div>
        {entry[2] === "ai-video-production" && (
          <Films detail open={(plan) => quote.current.open(chosen[0], plan)} />
        )}
        {entry[2] !== "ai-video-production" && (
          <section className="wrap deep">
            <div>
              <label>HOW WE WORK</label>
              <h2>
                Planning your <em>project.</em>
              </h2>
              <p>{example}</p>
            </div>
            <div className="scopeList">
              <h3>What we can include</h3>
              {features.map((f, i) => (
                <div key={f}>
                  <b>0{i + 1}</b> {f}
                </div>
              ))}
            </div>
            {project && urls[work] && (
              <a
                href={urls[work]}
                target="_blank"
                rel="noreferrer"
                className="project"
              >
                <div className="screen">
                  {shot ? (
                    <img src={shot} loading="lazy" alt={project[0]} />
                  ) : (
                    <Artwork id={work} name={project[0]} />
                  )}
                </div>
                <h3>{project[0]} ↗</h3>
                <p>{project[1]}</p>
              </a>
            )}
            <div>
              <label>BEFORE WE QUOTE</label>
              <h3>What should I send?</h3>
              <p>
                Share your current website or a brief, the customers you want to
                reach and your timeline. We’ll confirm what the starting price
                covers and quote any extras separately.
              </p>
              <a href="/#projects">See our portfolio ↗</a>
            </div>
          </section>
        )}
        <GuideLinks group={group} />
        <Quote
          selected={selected}
          toggle={(s) => toggleSelection(set, s)}
          ref={quote}
          clear={() => set([])}
        />
        <div className="wrap related">
          <h2>
            More <em>services.</em>
          </h2>
          {catalog
            .filter((c) => c !== entry)
            .map((c) => (
              <a key={c[2]} href={pagePath(c)}>
                {c[3]} ↗
              </a>
            ))}
        </div>
        <Contact services={services} initialService={chosen[0]} />
      </main>
      <footer className="wrap bar">
        <a href="/">VrajaByte Technologies ↗</a>
        <a href="/#faq">FAQs</a>
        <a href="/#projects">Our work</a>
        <a href={wa}>WhatsApp ↗</a>
      </footer>
    </div>
  );
}
