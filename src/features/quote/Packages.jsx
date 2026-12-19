import { useState } from "react";
import { groups } from "../../catalog";
import { price } from "./pricing";
const plans = [
  [
    "Campaign",
    "One offer, one action.",
    "A focused page for an ad campaign or product launch.",
    ["Offer and benefits", "Lead form", "Click-to-call button"],
  ],
  [
    "Basic",
    "Introduce your business.",
    "Give new customers a clear picture of what you do and how to reach you.",
    ["Business introduction", "Services overview", "Contact and WhatsApp"],
  ],
  [
    "Business",
    "Turn visits into enquiries.",
    "Show your work and help customers choose the right service.",
    ["Dedicated service pages", "Project gallery", "Enquiry forms"],
  ],
  [
    "Custom",
    "Build a tailored workflow.",
    "Plan a portal, booking journey or integration around the way your team works.",
    ["Custom interface", "Workflow planning", "API integration scope"],
  ],
  [
    "Store",
    "Sell products online.",
    "Help shoppers browse, add products to a cart and place orders.",
    ["Product catalogue", "Shopping cart", "Checkout flow"],
  ],
];
export default function Packages({ open }) {
  const [index, choose] = useState(1);
  const items = groups[0][2],
    item = items[index],
    plan = plans[index];
  return (
    <section className="wrap webPlans" id="packages">
      <label>● WEBSITE PACKAGES</label>
      <h2>
        Which website <em>fits you?</em>
      </h2>
      <p>
        Compare five starting prices. Select a package name for details or tap
        the price to get a quote.
      </p>
      <div className="planGrid">
        <div className="planList">
          {items.map((s, i) => (
            <div key={s[0]} className={index === i ? "current" : ""}>
              <button
                className="planName"
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <small>0{i + 1}</small>
                {s[0]}
              </button>
              <button
                className="planRate"
                aria-haspopup="dialog"
                onClick={() => open(s[0])}
              >
                {price(s)} ↗
              </button>
            </div>
          ))}
        </div>
        <article className={"planDetail theme" + index} key={index}>
          <small>
            {plan[0].toUpperCase()} / 0{index + 1}
          </small>
          <h3>{plan[1]}</h3>
          <p>{plan[2]}</p>
          <ul>
            {plan[3].map((s) => (
              <li key={s}>✓ {s}</li>
            ))}
          </ul>
          <button className="btn" onClick={() => open(item[0])}>
            From {price(item)} · Get quote ↗
          </button>
        </article>
      </div>
      <p className="fineprint">
        Typical features shown. Final scope is confirmed in your quote. Hosting,
        domain and third-party fees are separate.
      </p>
    </section>
  );
}
