const reports = [
  {
    id: "messages",
    heading: "Messaging conversations",
    value: "3,881",
    unit: "conversations started",
    details: [["Cost per conversation started", "₹38.71"]],
    alt: "Meta performance overview showing 3,881 conversations started at ₹38.71 each",
  },
  {
    id: "plays",
    heading: "Video engagement",
    value: "2,525,452",
    unit: "video plays",
    details: [
      ["Average play time", "2 sec"],
      ["Hook rate", "17.28%"],
      ["Ad length", "41 sec"],
    ],
    alt: "Meta video insights showing 2,525,452 plays and a 17.28% hook rate",
  },
];
export default function Ads() {
  return (
    <section id="marketing">
      <div className="wrap">
        <label>● CLIENT CAMPAIGN REPORTS</label>
        <h2>
          Meta Ads, <em>in numbers.</em>
        </h2>
        <p className="reportIntro">
          We track the difference between watching an ad and starting a
          conversation. These client reports show messaging activity and video
          engagement. A conversation can be the first step toward a booking.
        </p>
        <div className="reports">
          {reports.map((r) => (
            <article key={r.id}>
              <h3>{r.heading}</h3>
              <strong>{r.value}</strong>
              <span>{r.unit}</span>
              <dl>
                {r.details.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={"/media/" + r.id + ".webp"}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={"/media/" + r.id + ".webp"}
                  loading="lazy"
                  alt={r.alt}
                />
                View original report ↗
              </a>
            </article>
          ))}
        </div>
        <p className="reportNote">
          Plays may include repeat views. Conversation starts are counted
          separately from qualified leads and sales. The 41-second ad report is
          separate from the two portfolio films.
        </p>
        <div className="actions">
          <a className="btn" href="/services/meta-ads-management/">
            Explore Meta Ads ↗
          </a>
          <a className="btn outline" href="/services/google-ads-management/">
            Google Ads management ↗
          </a>
        </div>
      </div>
    </section>
  );
}
