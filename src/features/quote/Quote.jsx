import { groups } from "../../catalog.js";
import { money, services, price, wa, note } from "./pricing";
import { LeadForm } from "../../components/Contact";
export default function Quote({ selected, toggle, open }) {
  const chosen = services.filter(([s]) => selected.includes(s));
  const custom = chosen.some(([, v]) => v === null);
  const sum = (m) =>
    money(chosen.reduce((a, [, v, f]) => a + (!!f === m ? (v ?? 0) : 0), 0));
  const amount =
    custom && chosen.length === 1
      ? "Custom quote"
      : sum(false) +
        " once + " +
        sum(true) +
        " monthly" +
        (custom ? " · Video quoted separately" : "");
  const message = [
    "Hello VrajaByte, please quote for:",
    ...chosen.map((s) => s[0] + " — " + price(s)),
    "Starting estimate: " + amount,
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
            One-time{" "}
            <strong>
              {custom && chosen.length === 1 ? "Custom" : sum(false)}
            </strong>
            {custom && chosen.length > 1 && <small> + video quote</small>}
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
          <strong>{amount}</strong>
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
