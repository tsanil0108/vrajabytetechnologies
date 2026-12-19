import { useState, useEffect, useRef } from "react";
import software from "./assets/software.webp";
import { urls as destinations } from "./data/portfolio";
const order = [2, 0, 6, 8, 4, 7, 1, 9, 5, 3].filter((id) => destinations[id]);
export function Artwork({ id, name }) {
  return (
    <div
      role="img"
      aria-label={name + " concept illustration"}
      className={"artwork product" + id}
      style={{ backgroundImage: "url(" + software + ")" }}
    />
  );
}
const clientIds = [0, 2, 3, 8, 7, 9, 1];
function Clients({ projects, urls }) {
  const [still, setStill] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return (
    <div className="ribbon">
      <div className="clientHeading">
        <label>CLIENTS & PROJECTS</label>
        <button
          aria-label={still ? "Play logos" : "Pause logos"}
          onClick={() => setStill(!still)}
        >
          {still ? "▶" : "Ⅱ"}
        </button>
      </div>
      <div className={"logoRail" + (still ? " still" : "")}>
        {[0, 1, 2].map((n) => (
          <div className="logoRow" key={n} aria-hidden={n !== 0}>
            {clientIds.map((id) => (
              <a
                className={"logoTile logo" + id}
                tabIndex={n === 0 ? 0 : -1}
                href={urls[id]}
                target="_blank"
                rel="noreferrer"
                key={id}
                aria-label={projects[id][0]}
              >
                <img
                  src={
                    "/clients/" + id + ([1, 3].includes(id) ? ".svg" : ".webp")
                  }
                  alt={projects[id][0]}
                  loading="lazy"
                />
                {[1, 2, 3, 9].includes(id) && <span>{projects[id][0]}</span>}
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
const stats = [
  [10, "projects featured"],
  [6, "service areas"],
  [4, "software platforms"],
];
function Counters() {
  const [progress, set] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0,
  );
  const statsRef = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        const start = performance.now();
        function tick(now) {
          let t = Math.min(1, Math.max(0, (now - start) / 2100));
          set(1 - (1 - t) ** 2);
          if (t < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    watcher.observe(statsRef.current);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={statsRef} className="stats wrap">
      {stats.map(([value, name]) => (
        <div key={name}>
          <strong>{Math.round(progress * value)}</strong> {name}
        </div>
      ))}
    </div>
  );
}
export function Showcase({ projects, images, urls }) {
  const [pos, go] = useState(0);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const stopped = paused || hover || focus;
  const start = useRef(null);
  useEffect(() => {
    if (stopped) return;
    const timer = setTimeout(() => go((pos + 1) % order.length), 5500);
    return () => clearTimeout(timer);
  }, [pos, stopped]);
  const id = order[pos];
  const name = projects[id][0];
  const shot = images["./assets/work" + id + ".webp"];
  function choose(n) {
    go((n + order.length) % order.length);
  }
  return (
    <>
      <div className="hero">
        <div aria-hidden="true" className={"aura" + (paused ? " frozen" : "")}>
          <span />
          <span />
        </div>
        <svg
          className={"skyLines" + (paused ? " still" : "")}
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={"translate(0 " + i * 20 + ")"}>
              <path d="M-50 598 C 510 760 617 508 785 250 S 1210 -36 1510 120" />
              <path
                className="pulseLine"
                style={{ animationDelay: -i * 3 + "s" }}
                d="M-50 598 C 510 760 617 508 785 250 S 1210 -36 1510 120"
              />
            </g>
          ))}
        </svg>
        <div className="wrap heroGrid">
          <div className="intro">
            <label className="eyebrow">Websites · Apps · Performance ads</label>
            <h1>
              <span>
                <b>Turn clicks</b>
              </span>
              <span>
                <em>
                  into real
                  <svg viewBox="0 0 300 19" aria-hidden="true">
                    <path
                      d="M3 15Q118 -3 295 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </em>
              </span>
              <span>
                <b>
                  customers<span className="period">.</span>
                </b>
              </span>
            </h1>
            <p>
              We build websites and apps, run Google and Meta ads, and give your
              team a CRM so they know <strong>who to call next.</strong>
            </p>
            <div className="actions">
              <a
                className="btn"
                href="https://wa.me/917304603314?text=Hi%20VrajaByte%2C%20I%20would%20like%20a%20free%20website%20audit."
                target="_blank"
                rel="noreferrer"
              >
                Get a free audit
              </a>
              <a className="btn outline" href="#projects">
                See our work ↓
              </a>
            </div>
            <small>Free consultation · No commitment</small>
          </div>
          <div
            className="window"
            role="region"
            aria-label="Featured websites"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={(e) => setFocus(e.target.matches(":focus-visible"))}
            onBlur={() => setFocus(false)}
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 45) choose(pos + (dx < 0 ? 1 : -1));
            }}
          >
            <div className="browser">
              <div className="toolbar">
                <span>
                  ● <b>●</b> <i>●</i>
                </span>
                <div>{new URL(urls[id]).hostname}</div>
                <small>{shot ? "LIVE SITE ↗" : "CONCEPT ↗"}</small>
              </div>
              <a
                href={urls[id]}
                target="_blank"
                rel="noreferrer"
                className="preview"
                aria-label={"Open " + name}
              >
                {shot ? (
                  <img key={id} alt={name + " homepage"} src={shot} />
                ) : (
                  <Artwork key={id} id={id} name={name} />
                )}
              </a>
            </div>
            <div className="controls">
              <strong>{String(pos + 1).padStart(2, "0")}</strong>
              <span>{name}</span>
              <div className="segments">
                {order.map((idx, n) => (
                  <button
                    key={idx}
                    aria-label={"Show " + projects[idx][0]}
                    aria-pressed={pos === n}
                    onClick={() => choose(n)}
                  >
                    <span>
                      {n === pos && (
                        <i
                          style={{
                            animationPlayState: stopped ? "paused" : "running",
                          }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button
                className="pause"
                aria-label={paused ? "Play previews" : "Pause previews"}
                onClick={() => pause(!paused)}
              >
                {paused ? "▶" : "Ⅱ"}
              </button>
            </div>
          </div>
        </div>
        <Counters />
      </div>
      <Clients projects={projects} urls={urls} />
    </>
  );
}
export function Story({ images }) {
  const [play, setPlay] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [expanded, expand] = useState(false);
  const dialog = useRef(null);
  const reel = (
    <div className={"reel " + (play ? "playing" : "")}>
      <div className="slides">
        {[
          [0, "Find your audience."],
          [7, "Show what you do."],
          [2, "Make the first call easy."],
        ].map(([id, line], i) => (
          <div key={id} className={"scene scene" + i}>
            <strong>{line}</strong>
            <img
              alt=""
              src={images["./assets/work" + id + ".webp"]}
              loading="lazy"
            />
          </div>
        ))}
      </div>
      <div className="reelbar">
        <b>VrajaByte / Showreel</b>
        <button onClick={() => setPlay(!play)}>
          {play ? "Ⅱ Pause" : "▶ Play"}
        </button>
        <button
          onClick={() => {
            if (expanded) dialog.current.close();
            else {
              expand(true);
              dialog.current.showModal();
            }
          }}
        >
          {expanded ? "Close ×" : "Expand ↗"}
        </button>
      </div>
    </div>
  );
  return (
    <>
      <section id="about" className="night">
        <div className="wrap">
          <label>● ABOUT VRAJABYTE</label>
          <div className="story">
            <h2>
              What happens
              <br /> <em>after the click?</em>
            </h2>
            <div>
              <p>
                A family planning a move wants a price. A homebuyer wants a site
                visit. We design each form around what they need, then put the
                details in your team’s hands so the first call is useful.
              </p>
              <a href="#process">How we work ↗</a>
            </div>
          </div>
          {!expanded && reel}
          <dialog ref={dialog} className="cinema" onClose={() => expand(false)}>
            {expanded && reel}
          </dialog>
          <div className="principles">
            {[
              "Clear scope",
              "Upfront pricing",
              "Mobile-first design",
              "Lead tracking",
            ].map((s, i) => (
              <div key={s}>
                <small>0{i + 1}</small>
                <h3>{s}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
