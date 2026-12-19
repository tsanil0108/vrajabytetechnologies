import { features } from "./scope";
import Export from "./Export";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { groups } from "../../catalog";
import { money, services, price, wa, note } from "./pricing";
import { LeadForm } from "../../components/Contact";

function estimate(names) {
  const items = services.filter(([name]) => names.includes(name));
  const custom = items.some(([, v]) => v === null);
  const sum = (monthly) =>
    items.reduce((a, [, v, m]) => a + (!!m === monthly ? (v ?? 0) : 0), 0);
  const once = sum(false),
    recurring = sum(true);
  const amount = [
    once && money(once) + " one-time",
    recurring && money(recurring) + " / month",
    custom && "Video quoted separately",
  ]
    .filter(Boolean)
    .join(" + ");
  return { items, amount, once, recurring, custom };
}

function Request({ names, reset, brief, months }) {
  const dialog = useRef(null);
  const [client, setClient] = useState("");
  const [issued, issue] = useState(newReference);
  function newReference() {
    const date = new Date().toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const id = crypto
      .getRandomValues(new Uint32Array(1))[0]
      .toString(16)
      .padStart(8, "0")
      .toUpperCase();
    return { date, ref: "VBT-" + date.slice(-4) + "-" + id };
  }
  const [choice, choose] = useState(groups[0][2][1][0]);
  const { items, amount, once, recurring, custom } = estimate(
    names.length ? names : [choice],
  );
  const projection =
    months > 1 && recurring
      ? months +
        " months including one-time fees: " +
        money(once + months * recurring) +
        (custom ? " + video quote" : "")
      : "";
  const title = items.map(([name]) => name).join(", ");
  const message = [
    issued.ref,
    ...(brief ? [brief] : []),
    "Please quote for:",
    ...items.map((item) => item[0] + " — " + price(item)),
    "Starting estimate: " + amount,
    ...(projection ? [projection] : []),
    note,
  ].join("\n");
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      id="estimate"
      aria-labelledby="requestTitle"
      ref={dialog}
      onClose={reset}
    >
      <div className="requestHead">
        <div>
          <small>{issued.ref}</small>
          <h3 id="requestTitle">Request a quote</h3>
        </div>
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
      </div>
      <div className="requestBody">
        {!names.length && (
          <select
            className="quoteChoice"
            aria-label="Choose service"
            value={choice}
            onChange={(event) => {
              choose(event.target.value);
              issue(newReference());
            }}
          >
            {groups.map(([group, , rows]) => (
              <optgroup label={group} key={group}>
                {rows.map((row) => (
                  <option key={row[0]} value={row[0]}>
                    {row[0]} · {price(row)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        )}
        <div className="requestBill">
          {items.map((item) => (
            <div key={item[0]}>
              <span>{item[0]}</span>
              <strong>{price(item)}</strong>
            </div>
          ))}
          {items.length > 1 && <p>{amount}</p>}
        </div>
        {projection && <p className="briefSummary">{projection}</p>}
        {brief && <p className="briefSummary">{brief}</p>}
        <LeadForm
          onClientChange={setClient}
          quote={{ title, details: message }}
        />
        <p className="fineprint">
          {note} Add your name above to personalise the PDF. Downloading it
          won’t send an enquiry.
        </p>
        <div className="altRequest">
          <a
            href={wa + "?text=" + encodeURIComponent(message)}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp ↗
          </a>
          <Export data={{ ...issued, client, items, months, brief }} />
        </div>
      </div>
    </dialog>
  );
}

export default function Quote({ ref, selected, toggle, clear }) {
  const [request, setRequest] = useState(null);
  const [brief, setBrief] = useState("");
  const [category, pick] = useState(-1);
  const [months, period] = useState(1);
  const [search, find] = useState("");
  const [mode, filter] = useState("All");
  useImperativeHandle(
    ref,
    () => ({
      resetFilters() {
        pick(-1);
        find("");
        filter("All");
      },
      open(name, plan = "") {
        setBrief(plan);
        setRequest(name ? [name] : []);
      },
    }),
    [],
  );
  const { items, once, recurring, custom } = estimate(selected);
  const matches = (item, group) =>
    (category === -1 || groups[category][0] === group) &&
    (group + " " + item[0] + " " + features[item[0]].join(" "))
      .toLowerCase()
      .includes(search.trim().toLowerCase()) &&
    (mode === "All" || (mode === "Monthly" ? item[2] : !item[2]));
  const reset = () => {
    pick(-1);
    find("");
    filter("All");
  };
  const demo = [groups[0][2][1], groups[3][2][1]];
  return (
    <section id="pricing">
      <div className="wrap">
        <label>● PRICING / ALL SERVICES</label>
        <h2>
          Build your <em>estimate.</em>
        </h2>
        <p className="qHelp">
          Choose a price for a quick quote, or use <b>＋</b> to put a few
          services together. See what you’ll pay upfront and what repeats each
          month.
        </p>
        <div
          className="categories"
          role="group"
          aria-label="Service categories"
        >
          {[
            "All services",
            "Websites",
            "Software",
            "Apps",
            "Advertising",
            "Automation",
            "Brand & video + SEO",
          ].map((c, i) => (
            <button
              key={c}
              aria-pressed={category === i - 1}
              onClick={() => {
                pick(i - 1);
                find("");
                filter("All");
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="priceLayout">
          <div className="priceList">
            <div className="priceTools">
              <input
                type="search"
                aria-label="Find a service"
                placeholder="Search by service or feature"
                value={search}
                onChange={(e) => find(e.target.value)}
              />
              <div>
                {["All", "One-time", "Monthly"].map((m) => (
                  <button
                    key={m}
                    aria-pressed={mode === m}
                    onClick={() => filter(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            {groups.map(([title, intro, options], i) => {
              const list = options.filter((item) => matches(item, title));
              return (
                <div
                  id={"price" + i}
                  key={title}
                  className="priceGroup"
                  hidden={!list.length}
                >
                  <h3>
                    <small>0{i + 1}</small>
                    <span>
                      {title}
                      <span className="groupIntro">{intro}</span>
                    </span>
                  </h3>
                  {list.map((item) => {
                    const [name] = item,
                      added = selected.includes(name);
                    return (
                      <div
                        key={name}
                        className={"priceEntry" + (added ? " picked" : "")}
                      >
                        <div className="rateRow">
                          <button
                            className="rate"
                            aria-haspopup="dialog"
                            onClick={() => setRequest([name])}
                          >
                            <span>{name}</span>
                            <strong>
                              {price(item)} <i>↗</i>
                            </strong>
                          </button>
                          <button
                            className="addRate"
                            aria-label={(added ? "Remove " : "Add ") + name}
                            aria-pressed={added}
                            onClick={() => toggle(name)}
                          >
                            {added ? "✓" : "＋"}
                          </button>
                        </div>
                        <details className="rateDetails">
                          <summary>What’s included?</summary>
                          <ul>
                            {features[name].map((f) => (
                              <li key={f}>{f}</li>
                            ))}
                          </ul>
                          {name === "AI video production" && (
                            <a href="/services/ai-video-production/#films">
                              Watch the client films ↗
                            </a>
                          )}
                        </details>
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {!groups.some(([g, , opts]) => opts.some((s) => matches(s, g))) && (
              <p>
                No matching services. <button onClick={reset}>Show all</button>
              </p>
            )}
          </div>
          <aside className="receipt">
            <div className="receiptHead">
              <small>
                {items.length
                  ? "YOUR ESTIMATE / " + items.length
                  : "SAMPLE ESTIMATE"}
              </small>
              {items.length > 0 && <button onClick={clear}>Clear all</button>}
            </div>
            {items.length ? (
              <div className="basket">
                {items.map((item) => (
                  <div key={item[0]}>
                    <button
                      aria-label={"Remove " + item[0] + " from estimate"}
                      onClick={() => toggle(item[0])}
                    >
                      ×
                    </button>
                    <span>{item[0]}</span>
                    <button onClick={() => setRequest([item[0]])}>
                      {price(item)}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="demo">
                <h3>Website + Meta Ads</h3>
                <p>
                  A site for your business and a campaign to bring people to it.
                </p>
                {demo.map((item) => (
                  <button key={item[0]} onClick={() => setRequest([item[0]])}>
                    {item[0]}
                    <strong>{price(item)} ↗</strong>
                  </button>
                ))}
              </div>
            )}
            {items.length > 0 && (
              <div className="sums" aria-live="polite">
                {once > 0 && (
                  <button onClick={() => setRequest(selected)}>
                    One-time <strong>{money(once)}</strong>
                  </button>
                )}
                {recurring > 0 && (
                  <button onClick={() => setRequest(selected)}>
                    Monthly <strong>{money(recurring)}</strong>
                  </button>
                )}
                {recurring > 0 && (
                  <div className="forecast">
                    <div role="group" aria-label="Estimate period">
                      {[1, 3, 6, 12].map((n) => (
                        <button
                          key={n}
                          aria-pressed={months === n}
                          onClick={() => period(n)}
                        >
                          {n} mo
                        </button>
                      ))}
                    </div>
                    <span>
                      {months === 1 ? "First month" : months + " months"}
                      {once ? " incl. setup" : ""}
                    </span>
                    <strong>{money(once + months * recurring)}</strong>
                    <small>
                      For planning only. Excludes ad spend
                      {custom ? " and video production" : ""}.
                    </small>
                  </div>
                )}
                {custom && (
                  <button onClick={() => setRequest(selected)}>
                    Video production <strong>Custom quote</strong>
                  </button>
                )}
              </div>
            )}
            <button
              className="btn"
              onClick={() =>
                setRequest(items.length ? selected : demo.map(([s]) => s))
              }
            >
              {items.length ? "Request this quote" : "Quote this example"} ↗
            </button>
            <p className="fineprint">{note}</p>
          </aside>
          {items.length > 0 && (
            <button
              className="mobileQuote"
              onClick={() => setRequest(selected)}
            >
              {items.length} selected · Request quote ↗
            </button>
          )}
        </div>
        {request && (
          <Request
            names={request}
            brief={brief}
            months={request === selected ? months : 1}
            reset={() => {
              setRequest(null);
              setBrief("");
            }}
          />
        )}
      </div>
    </section>
  );
}
