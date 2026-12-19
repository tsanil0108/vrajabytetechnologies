import { useState, useRef, useEffect } from "react";
import logo from "./assets/anil.png";
import { Artwork, Showcase, Story, Packages } from "./Showcase";
import urls from "./urls.json";
import Contact, { LeadForm } from "./components/Contact";
import "./studio.css";
import "./motion.css";

const images = import.meta.glob("./assets/work*.webp", {
  eager: true,
  import: "default",
});
const wa = "https://wa.me/917304603314";
const money = (n) => "₹" + n.toLocaleString("en-IN");
const projects = [
  ["Hello Packers", "Home, office and vehicle relocation in Mumbai"],
  ["Smart Library", "Library management • Books, members and loans"],
  ["Elegance Heights", "Real estate • Residences, floor plans and amenities"],
  ["APM Relocation", "Moving services and quote requests"],
  ["InfluGrow", "Influencer marketing • Creator campaigns"],
  ["InsuraTrack", "Insurance management • Policies and renewals"],
  ["AI Sales OS", "Sales CRM • Moving enquiries and follow-ups"],
  ["Herga’s Solutions", "Residential and industrial rooftop solar"],
  ["Jimkey Ecopower", "Environmental compliance and resource recovery"],
  ["Elite Cargo", "Packing, transport and moving enquiries"],
];
const groups = [
  [
    "Websites",
    "From a single campaign page to an online shop with checkout.",
    [
      ["Landing page", 3999],
      ["Basic website", 4999],
      ["Business website", 9999],
      ["Custom website", 19999],
      ["E-commerce website", 24999],
    ],
  ],
  [
    "Custom software",
    "Manage leads, customers and daily operations in one place.",
    [
      ["Custom software", 34999],
      ["CRM development", 28000],
      ["ERP development", 49999],
    ],
  ],
  [
    "Mobile apps",
    "Turn booking, tracking and payment flows into an app.",
    [
      ["Android app", 29999],
      ["Android + iOS app", 59999],
    ],
  ],
  [
    "Performance marketing",
    "Reach people on Google Search, Instagram and Facebook.",
    [
      ["Google Ads", 5999, true],
      ["Meta Ads", 4999, true],
      ["Google + Meta Ads", 9999, true],
    ],
  ],
  [
    "AI & automation",
    "Answer enquiries, route leads and schedule follow-ups.",
    [
      ["WhatsApp automation", 14999],
      ["AI chatbot", 19999],
    ],
  ],
  [
    "Brand & search",
    "Build a visual identity and help customers find you.",
    [
      ["Logo design", 1499],
      ["Social media marketing", 7999, true],
      ["SEO", 5999, true],
    ],
  ],
];
const services = groups.flatMap((g) => g[2]);
const price = ([, v, m]) => money(v) + (m ? " / month" : "");
const note =
  "Starting prices in INR. Ad spend, domains, hosting and third-party fees are separate. Final pricing depends on scope.";
function Brand() {
  return (
    <a href="#home" className="brand">
      <img src={logo} alt="VrajaByte Technologies — Home" />
    </a>
  );
}

function Tracking() {
  const [stage, setStage] = useState(0);
  const [active, run] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setStage((s) => (s + 1) % 4), 3000);
    return () => clearInterval(id);
  }, [active]);
  return (
    <button
      className="track"
      onClick={() => run(!active)}
      aria-label={active ? "Pause tracking demo" : "Play tracking demo"}
    >
      <span key={stage}>
        {
          ["Booking confirmed", "Truck assigned", "On the road", "Delivered ✓"][
            stage
          ]
        }
      </span>{" "}
      {active ? "Ⅱ" : "▶"}
      <span className="trackline" style={{ width: (stage + 1) * 25 + "%" }} />
    </button>
  );
}

function Work() {
  const [filter, set] = useState("All work");
  return (
    <section id="projects">
      <div className="wrap">
        <label>● PORTFOLIO</label>
        <h2>
          Selected <em>work.</em>
        </h2>
        <div className="tabs">
          {["All work", "Websites", "CRM & SaaS", "Mobile apps"].map((f) => (
            <button key={f} aria-pressed={f === filter} onClick={() => set(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="grid">
          {[0, 2, 7, 6, 4, 1, 5, 3, 8, 9].map((i) => {
            const img = images["./assets/work" + i + ".webp"],
              [name, desc] = projects[i];
            if (
              filter !== "All work" &&
              filter !== (img ? "Websites" : "CRM & SaaS")
            )
              return null;
            return (
              <a
                className="project"
                key={i}
                href={urls[i]}
                target="_blank"
                rel="noreferrer"
              >
                <div className="screen">
                  {img ? (
                    <img
                      loading="lazy"
                      src={img}
                      alt={name + " website preview"}
                    />
                  ) : (
                    <Artwork id={i} name={name} />
                  )}
                </div>
                <h3>
                  {name} <span>↗</span>
                </h3>
                <p>{desc}</p>
              </a>
            );
          })}
        </div>
        {["All work", "Mobile apps"].includes(filter) && (
          <article className="app">
            <div>
              <label>MOBILE APP / DESIGN CONCEPT</label>
              <h2>Hello Packers</h2>
              <p>
                Plan a move, compare quotes and track the truck from pickup to
                delivery.
              </p>
              <a href="#contact">Discuss an app ↗</a>
            </div>
            <div className="phone">
              <strong>◈ Hello Packers</strong>
              <h3>Your move</h3>
              <div className="route">
                ● Andheri, Mumbai
                <br />┊<br />◉ Kothrud, Pune
              </div>
              <p>2 BHK • 24 boxes</p>
              <Tracking />
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
function Ads() {
  const [meta, set] = useState(false);
  const values = meta ? ["₹30,000", "500", "₹60"] : ["₹45,000", "300", "₹150"];
  return (
    <section id="marketing">
      <div className="wrap split">
        <div>
          <label>● PERFORMANCE MARKETING</label>
          <h2>
            From ad click
            <br />
            to enquiry.
          </h2>
          <p>
            We connect Google and Meta campaigns to landing pages, WhatsApp and
            CRM follow-ups.
          </p>
          <h3>Marketing clients</h3>
          <p>Hello Packers · APM Relocation · PPM · Elegance Heights</p>
        </div>
        <div className="dashboard">
          <label>DEMO · SAMPLE DATA ONLY</label>
          <div className="tabs">
            {["Google Ads", "Meta Ads"].map((s, i) => (
              <button
                key={s}
                aria-pressed={meta === !!i}
                onClick={() => set(!!i)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="metrics">
            {["Spend", "Leads", "Per lead"].map((s, i) => (
              <div key={s}>
                {s}
                <strong>{values[i]}</strong>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 360 110" aria-hidden="true">
            <path d="M0 20H360M0 55H360M0 90H360" stroke="#edf1fa" />
            <polyline
              fill="none"
              stroke="#135aff"
              strokeWidth="4"
              points={
                meta
                  ? "0,90 48,57 90,70 132,22 180,47 218,37 270,53 320,30 360,8"
                  : "0,90 45,85 80,55 123,68 170,40 213,53 256,22 290,39 360,12"
              }
            />
          </svg>
          <small>Illustration only. No client results are shown.</small>
        </div>
      </div>
    </section>
  );
}
function Quote({ selected, toggle, open }) {
  const chosen = services.filter(([s]) => selected.includes(s));
  const sum = (m) =>
    money(chosen.reduce((a, [, v, f]) => a + (!!f === m ? v : 0), 0));
  const message = [
    "Hello VrajaByte, please quote for:",
    ...chosen.map((s) => s[0] + " — " + price(s)),
    "Starting estimate: " + sum(false) + " once + " + sum(true) + " monthly.",
    note,
  ].join("\n");
  return (
    <section id="pricing">
      <div className="wrap">
        <label>● PRICING</label>
        <h2>
          Build your <em>estimate.</em>
        </h2>
        <p>Choose one or more services. {note}</p>
        <div className="grid">
          {groups.map(([title, , items], i) => (
            <div id={"price" + i} className="card" key={title}>
              <h3>{title}</h3>
              {items.map((s) => (
                <button
                  key={s[0]}
                  aria-pressed={selected.includes(s[0])}
                  className="option"
                  onClick={() => toggle(s[0])}
                >
                  <span>
                    {selected.includes(s[0]) ? "✓ " : "＋ "}
                    {s[0]}
                  </span>
                  <strong>{price(s)}</strong>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="total">
          <div>
            One-time <strong>{sum(false)}</strong>
          </div>
          <div>
            Monthly <strong>{sum(true)}</strong>
          </div>
          <button
            className="btn"
            onClick={() =>
              chosen.length ? open() : document.querySelector(".option").focus()
            }
          >
            {chosen.length ? "Review estimate ↗" : "Choose services ↑"}
          </button>
        </div>
        <dialog id="estimate">
          <form method="dialog">
            <button aria-label="Close" className="close">
              ×
            </button>
          </form>
          <h3>VrajaByte Technologies</h3>
          <p>Starting estimate · +91 7304603314</p>
          {chosen.map((s) => (
            <p key={s[0]}>
              {s[0]} — {price(s)}
            </p>
          ))}
          <strong>
            {sum(false)} once + {sum(true)} monthly
          </strong>
          <p>{note}</p>
          <LeadForm
            key={message}
            quote={{
              title: chosen.map((s) => s[0]).join(", "),
              details: message,
            }}
          />
          <a
            className="btn"
            href={wa + "?text=" + encodeURIComponent(message)}
            target="_blank"
            rel="noreferrer"
          >
            Request on WhatsApp ↗
          </a>{" "}
          <button className="print" onClick={() => window.print()}>
            Print / Save PDF
          </button>
        </dialog>
      </div>
    </section>
  );
}
export default function App() {
  const [menu, setMenu] = useState(false),
    [selected, set] = useState([]);
  const scope = useRef(null);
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
    set((old) =>
      old.includes(s)
        ? old.filter((k) => k !== s)
        : [
            ...old.filter(
              (k) =>
                !(
                  k.endsWith("Ads") &&
                  s.endsWith("Ads") &&
                  (k.includes("+") || s.includes("+"))
                ),
            ),
            s,
          ],
    );
  }
  return (
    <div ref={scope} id="home">
      <header>
        <div className="wrap bar">
          <Brand />
          <nav className={menu ? "active" : ""} onClick={() => setMenu(false)}>
            {[
              ["Home", "home"],
              ["About us", "about"],
              ["Services", "services"],
              ["Our work", "projects"],
              ["Marketing", "marketing"],
              ["Pricing", "pricing"],

              ["Contact", "contact"],
            ].map(([n, id]) => (
              <a key={id} href={"#" + id}>
                {n}
              </a>
            ))}
          </nav>
          <a className="btn" href="#pricing" onClick={() => setMenu(false)}>
            Get a quote
          </a>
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
        <Story images={images} />
        <Packages
          select={(name) =>
            set((old) => [
              ...old.filter((s) => !groups[0][2].some(([n]) => s === n)),
              name,
            ])
          }
        />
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
                  <a href={"#price" + i}>View pricing ↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Work />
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
              ].map(([n, i]) => (
                <a key={i} href={urls[i]} target="_blank" rel="noreferrer">
                  {n} ↗
                </a>
              ))}
            </div>
          </div>
        </section>
        <Ads />
        <Quote
          selected={selected}
          toggle={toggle}
          open={() => document.querySelector("#estimate").showModal()}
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
                We work with movers, property developers, solar businesses and
                service teams. We map how enquiries reach your team before we
                design the website or software behind them.
              </p>
            </div>
            <div>
              {[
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
