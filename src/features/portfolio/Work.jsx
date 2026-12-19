import { useState, useEffect, useRef } from "react";
import { projects, images, urls } from "../../data/portfolio";
import { Artwork } from "../../Showcase";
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

function Preview({ id, close, open }) {
  const ref = useRef(null);
  const [name, desc] = projects[id];
  const shot = images["./assets/work" + id + ".webp"];
  const service = shot
    ? "Business website"
    : id === 6
      ? "CRM development"
      : "Custom software";
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog ref={ref} className="workPreview" aria-label={name} onClose={close}>
      <button
        aria-label="Close preview"
        className="closePreview"
        onClick={() => ref.current.close()}
      >
        ×
      </button>
      <div className="screen">
        {shot ? (
          <img alt={name + " preview"} src={shot} />
        ) : (
          <Artwork id={id} name={name} />
        )}
      </div>
      <div className="previewCopy">
        <small>{shot ? "WEBSITE" : "SOFTWARE · CONCEPT ILLUSTRATION"}</small>
        <h3>{name}</h3>
        <p>{desc}</p>
        <div className="actions">
          <a
            className="btn outline"
            href={urls[id]}
            target="_blank"
            rel="noreferrer"
          >
            Visit site ↗
          </a>
          <button
            className="btn"
            onClick={() => {
              ref.current.close();
              open(service);
            }}
          >
            Get a similar project ↗
          </button>
        </div>
      </div>
    </dialog>
  );
}
export default function Work({ open }) {
  const [focus, show] = useState(null);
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
        {focus !== null && (
          <Preview id={focus} close={() => show(null)} open={open} />
        )}
        <div className="grid workGrid">
          {[0, 2, 7, 6, 4, 1, 5, 3, 8, 9].map((i) => {
            const img = images["./assets/work" + i + ".webp"],
              [name, desc] = projects[i];
            if (
              filter !== "All work" &&
              filter !== (img ? "Websites" : "CRM & SaaS")
            )
              return null;
            if (!urls[i])
              return (
                <article className="project showcaseOnly" key={i}>
                  <div className="screen">
                    <Artwork id={i} name={name} />
                  </div>
                  <h3>{name}</h3>
                </article>
              );
            return (
              <article className="project liveProject" key={i}>
                <button
                  className="inspect"
                  aria-label={"Preview " + name}
                  onClick={() => show(i)}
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
                  <span className="workPill">
                    {img ? "Website" : "Software concept"}
                  </span>
                  <span className="zoomWork">⤢ Preview</span>
                </button>
                <a href={urls[i]} target="_blank" rel="noreferrer">
                  <h3>
                    {name} <span>↗</span>
                  </h3>
                </a>
                <p>{desc}</p>
              </article>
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
              <button
                className="btn outline"
                onClick={() => open("Android app")}
              >
                Discuss an app ↗
              </button>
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
