import { useState, useEffect } from "react";
const phases = [
  [
    "Discover",
    "What should a visitor do?",
    "We map how a customer finds you, what they need to know and when your team should follow up.",
    "A project brief with a clear customer journey",
    ["Search ad", "Service page", "Enquiry"],
  ],
  [
    "Scope",
    "Choose the right features.",
    "We separate launch essentials from later additions and agree on the cost of each part before development.",
    "An itemised quote and delivery plan",
    ["Core pages", "Integrations", "Milestones"],
  ],
  [
    "Build",
    "Try it before launch.",
    "We share a working preview. You can check the copy, try a booking and test the enquiry flow on your phone.",
    "A review link and a list of changes",
    ["Interface", "Mobile checks", "Your review"],
  ],
  [
    "Launch",
    "Go live and check the details.",
    "We publish the approved version, check the public pages and confirm where calls and form enquiries go.",
    "A live website and handover notes",
    ["Publish", "Verify forms", "Handover"],
  ],
];
export default function Process() {
  const [step, set] = useState(0);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [name, title, desc, output, list] = phases[step];
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => set((step + 1) % 4), 7000);
    return () => clearTimeout(timer);
  }, [step, playing]);
  function pick(i) {
    play(false);
    set(i);
  }
  return (
    <section className="wrap journey" id="process">
      <label>● OUR PROCESS</label>
      <h2>
        From first call <em>to launch.</em>
      </h2>
      <div className="journeyPanel">
        <div className="journeySteps">
          {phases.map(([s], i) => (
            <button key={s} aria-pressed={i === step} onClick={() => pick(i)}>
              <small>0{i + 1}</small>
              {s}
              <span>↗</span>
            </button>
          ))}
        </div>
        <div key={step} className="journeyCopy">
          <small>STEP 0{step + 1} / 04</small>
          <h3>{title}</h3>
          <p>{desc}</p>
          <strong>You get</strong>
          <div>{output}</div>
        </div>
        <div className={"journeyArt theme" + step}>
          <div className="journeyCaption">
            <small>{name.toUpperCase()}</small>
            <button onClick={() => play(!playing)}>
              {playing ? "Ⅱ Pause" : "▶ Play"}
            </button>
          </div>
          <div className="journeyTiles" key={step}>
            {list.map((s, i) => (
              <div key={s}>
                <b>{["◎", "✳", "✓"][i]}</b>
                {s}
              </div>
            ))}
          </div>
          <div className="journeyProgress">
            <span
              key={step}
              style={{ animationPlayState: playing ? "running" : "paused" }}
            />
          </div>
          <div className="journeyNav">
            <button
              onClick={() => pick((step + 3) % 4)}
              aria-label="Previous step"
            >
              ←
            </button>
            <button onClick={() => pick((step + 1) % 4)} aria-label="Next step">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
