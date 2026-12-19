import { useEffect, useState } from "react";
const tips = [
  ["01", "See how we work", "Explore client projects", "/#projects"],
  ["02", "Watch a short film", "See our AI video ads", "/#films"],
  ["03", "Plan your budget", "Build a PDF estimate", "/#pricing"],
];
export default function Tips() {
  const [index, set] = useState(-1);
  const [paused, pause] = useState(false);
  const [closed, close] = useState(false);
  const [hover, hold] = useState(false);
  useEffect(() => {
    if (closed || paused || hover) return;
    const timer = setInterval(
      () => {
        if (
          !document.hidden &&
          !document.querySelector(
            ".privacyBox,dialog[open],input:focus,textarea:focus,select:focus,header [aria-expanded=true]",
          )
        )
          set((index + 1) % tips.length);
      },
      index < 0 ? 13000 : 17000,
    );
    return () => clearInterval(timer);
  }, [closed, paused, hover, index]);
  useEffect(() => {
    const blocked = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) blocked.add(e.target);
        else blocked.delete(e.target);
      }
      document.body.classList.toggle("quietTips", blocked.size > 0);
    });
    document
      .querySelectorAll("#films,#pricing,#contact,footer")
      .forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.body.classList.remove("quietTips");
    };
  }, []);
  if (index < 0 || closed) return null;
  const [step, title, action, url] = tips[index];
  return (
    <aside
      className="siteTip"
      aria-label="Explore VrajaByte"
      onMouseEnter={() => hold(true)}
      onMouseLeave={() => hold(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") close(true);
      }}
    >
      <a href={url} onFocus={() => pause(true)} onClick={() => close(true)}>
        <span key={step}>{step}</span>
        <div>
          {title}
          <strong>{action} ↗</strong>
        </div>
      </a>
      <button
        aria-label={paused ? "Resume tips" : "Pause tips"}
        onClick={() => pause(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
      <button aria-label="Dismiss tips" onClick={() => close(true)}>
        ×
      </button>
    </aside>
  );
}
