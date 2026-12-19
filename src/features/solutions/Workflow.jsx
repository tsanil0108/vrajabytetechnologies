import { useState, useEffect } from "react";
import { guides } from "../../data/guides";

export function Workflow() {
  const [index, select] = useState(0);
  const [step, set] = useState(0);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const guide = guides[index];
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => set((s) => (s + 1) % 4), 6500);
    return () => clearTimeout(timer);
  }, [playing, step, index]);
  return (
    <section id="workflows">
      <div className="wrap">
        <label>● SOFTWARE IN ACTION</label>
        <h2>
          What happens <em>after the click?</em>
        </h2>
        <div className="flowOptions">
          {guides.map((g, i) => (
            <button
              key={g.path}
              aria-pressed={index === i}
              onClick={() => {
                select(i);
                set(0);
              }}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className={"flowPanel flow" + index}>
          <div className="flowCopy" key={guide.path}>
            <small>INTERACTIVE EXAMPLE / 0{index + 1}</small>
            <h3>{guide.heading}</h3>
            <p>{guide.summary}</p>
            <a href={guide.path}>Read the full guide ↗</a>
          </div>
          <div className="flowDemo">
            <div className="flowTop">
              STEP 0{step + 1} / 04
              <button
                aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
                onClick={() => play(!playing)}
              >
                {playing ? "Ⅱ Pause" : "▶ Play"}
              </button>
            </div>
            <div className="rail">
              {guide.steps.map(([n], i) => (
                <button
                  key={n}
                  aria-label={n}
                  aria-pressed={i === step}
                  onClick={() => {
                    set(i);
                    play(false);
                  }}
                >
                  {i < step ? "✓" : i + 1}
                </button>
              ))}
            </div>
            <div key={index + "-" + step} className="flowText">
              <strong>{guide.steps[step][0]}</strong>
              <p>{guide.steps[step][1]}</p>
            </div>
            <div className="flowMeter" key={guide.path + step}>
              <span
                style={{ animationPlayState: playing ? "running" : "paused" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function GuideLinks({ group }) {
  return (
    <aside className="wrap guideLinks">
      <h3>Related guides</h3>
      {guides
        .filter((g) => g.groups.includes(group))
        .map((g) => (
          <a href={g.path} key={g.path}>
            {g.title} ↗
          </a>
        ))}
    </aside>
  );
}
