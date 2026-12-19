import { useEstimate } from "../data/preferences";
import { catalog, groups, pagePath } from "../catalog.js";
import { projects, images, urls } from "../data/portfolio";
import Contact from "../components/Contact";
import Quote from "../features/quote/Quote";
import { wa, services, toggleSelection } from "../features/quote/pricing";
import { useRef, useState, useEffect } from "react";
import Process from "../components/Process";
import Packages from "../features/quote/Packages";
import { Showcase, Story } from "../Showcase";
import Films from "../features/portfolio/Films";
import Ads from "../components/Marketing";
import Work from "../features/portfolio/Work";
import { Workflow } from "../features/solutions/Workflow";
function Brand() {
  return (
    <a href="#home" className="brand">
      <img
        src="/vrajabyte.webp"
        width="100"
        height="100"
        alt="VrajaByte Technologies — Home"
      />
    </a>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false),
    [selected, set] = useEstimate([]);
  const scope = useRef(null);
  const quote = useRef(null);
  const open = (name) => quote.current.open(name);
  useEffect(() => {
    const dismiss = (e) => {
      if (e.key === "Escape" || !e.target.closest?.("header")) setMenu(false);
    };
    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("show");
      }),
    );
    scope.current
      .querySelectorAll("section")
      .forEach((el) => observer.observe(el));
    const root = scope.current;
    const onScroll = () =>
      root.style.setProperty(
        "--progress",
        String(
          window.scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  function toggle(s) {
    toggleSelection(set, s);
  }
  return (
    <div ref={scope} id="home">
      <header>
        <div className="wrap bar">
          <Brand />
          <nav className={menu ? "active" : ""} onClick={() => setMenu(false)}>
            {[
              ["About us", "about"],
              ["Services", "services"],
              ["Our work", "projects"],
              ["AI videos", "films"],
              ["Marketing", "marketing"],
              ["Pricing", "pricing"],

              ["Contact", "contact"],
            ].map(([n, id]) => (
              <a key={id} href={"#" + id}>
                {n}
              </a>
            ))}
          </nav>
          <button
            className="btn"
            aria-haspopup="dialog"
            onClick={() => {
              setMenu(false);
              open();
            }}
          >
            Get a quote
          </button>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "×" : "☰"}
          </button>
        </div>
      </header>
      <main>
        <Showcase projects={projects} images={images} urls={urls} />
        <Workflow />
        <Story images={images} />
        <Process />
        <Packages open={open} />
        <section id="services">
          <div className="wrap">
            <label>● SERVICES</label>
            <h2>
              What we <em>do.</em>
            </h2>
            <div className="grid">
              {groups.map(([name, desc], i) => (
                <article key={name} className="card">
                  <b className="glyph">{["⟨/⟩", "▥", "▯", "↗", "✦", "◎"][i]}</b>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <div className="serviceLinks">
                    {catalog
                      .filter((row) => row[0] === i)
                      .map((row) => (
                        <a key={row[2]} href={pagePath(row)}>
                          {row[3]} ↗
                        </a>
                      ))}
                  </div>
                  <a
                    className="priceLink"
                    onClick={() => quote.current.resetFilters()}
                    href={"#price" + i}
                  >
                    View pricing ↓
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Work open={open} />
        <section className="night" id="industries">
          <div className="wrap">
            <label>● INDUSTRIES</label>
            <h2>
              Built for <em>your business.</em>
            </h2>
            <div className="sectors">
              {[
                ["Logistics", 0],
                ["Real estate", 2],
                ["Solar energy", 7],
                ["Education", 1],
                ["Insurance", 5],
                ["Creator marketing", 4],
              ].map(([n, i]) =>
                !urls[i] ? (
                  <span className="industryName" key={i}>
                    {n}
                  </span>
                ) : (
                  <a key={i} href={urls[i]} target="_blank" rel="noreferrer">
                    {n} ↗
                  </a>
                ),
              )}
            </div>
          </div>
        </section>
        <Films />
        <Ads />
        <Quote
          selected={selected}
          toggle={toggle}
          ref={quote}
          clear={() => set([])}
        />
        <section id="faq">
          <div className="wrap split">
            <div>
              <label>● FAQ</label>
              <h2>
                Questions,
                <br />
                <em>answered.</em>
              </h2>
              <p>
                You can check prices and download an estimate before you get in
                touch. Here’s what happens when you’re ready to talk.
              </p>
            </div>
            <div>
              {[
                [
                  "Can I share the estimate with my team?",
                  "Yes. Pick your services under Pricing, open the quote and choose Download PDF. Add your name first if you’d like it on the document. You don’t need to submit the form.",
                ],
                [
                  "How does a project start?",
                  "We review your brief, agree on deliverables and timing, then share a written quote before development.",
                ],
                [
                  "What technology do you use?",
                  "React for web interfaces, Java and Spring Boot for backend services, and SQL databases for structured records.",
                ],
                [
                  "Is ad spend included?",
                  "No. The monthly fee covers management. Your campaign budget is paid separately to Google or Meta.",
                ],
                [
                  "How are enquiries handled?",
                  "Our form uses EmailJS to deliver your contact details and brief to VrajaByte. WhatsApp links open a draft you can review before sending.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Contact services={services} />
      </main>
      <footer className="wrap bar">
        <Brand />
        <a href="#workflows">Software guides</a>
        <a href="#packages">Website packages</a>
        <a href="#faq">FAQs</a>
        <a href="#industries">Industries</a>
        <a href="#pricing">Pricing</a>
        <a href="https://www.instagram.com/vrajabyte_technologies/">
          Instagram ↗
        </a>
        <a href={wa}>WhatsApp ↗</a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
