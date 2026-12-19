import { useState } from "react";
export default function Ads() {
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
