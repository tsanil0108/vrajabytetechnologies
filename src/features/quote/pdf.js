import { jsPDF } from "jspdf";
import { catalog, groups } from "../../catalog";

const features = Object.fromEntries(
  catalog.map(([g, i, , , , , list]) => [groups[g][2][i][0], list]),
);
Object.assign(features, {
  "Basic website": [
    "Business introduction",
    "Services overview",
    "Contact and WhatsApp links",
  ],
  "Custom website": [
    "Custom screens",
    "Workflow design",
    "Integration planning",
  ],
  "Android + iOS app": [
    "Android and iOS interfaces",
    "Backend integration",
    "Device testing",
  ],
  "Google + Meta Ads": [
    "Google Search campaigns",
    "Facebook and Instagram ads",
    "Lead reporting",
  ],
});
const navy = "#203c63",
  orange = "#f58429",
  ink = "#142334",
  white = "#ffffff";
const cash = (value) => "INR " + value.toLocaleString("en-IN");
const clean = (s) =>
  s
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

// Keep complex scripts shaped by the browser, including Devanagari client names.
function clientLabel(doc, name, x, y, width) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 90;
  const ctx = canvas.getContext("2d");
  ctx.font = "46px Georgia, serif";
  ctx.fillStyle = ink;
  const length = Math.min(1190, Math.ceil(ctx.measureText(name).width) + 8);
  ctx.fillText(name, 2, 59, 1180);
  const part = document.createElement("canvas");
  part.width = length;
  part.height = 90;
  part.getContext("2d").drawImage(canvas, 0, 0);
  doc.addImage(part, "PNG", x, y - 13, Math.min(width, length / 4.6), 90 / 4.6);
}

export function makeQuotation({ items, client, ref, date }) {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  doc.setProperties({
    title: "VrajaByte Technologies | " + ref,
    author: "VrajaByte Technologies",
  });
  const left = 34,
    right = 561,
    width = right - left;
  const box = (x, y, w, h, fill, stroke = false) => {
    doc.setFillColor(fill);
    doc.setDrawColor("#536276");
    doc.setLineWidth(0.48);
    doc.rect(x, y, w, h, stroke ? "FD" : "F");
  };
  const font = (size, style = "normal", colour = ink) => {
    doc.setFont("times", style);
    doc.setFontSize(size);
    doc.setTextColor(colour);
  };
  const text = (
    s,
    x,
    y,
    size = 10,
    style = "normal",
    color = ink,
    align = "left",
  ) => {
    font(size, style, color);
    doc.text(String(s), x, y, { align });
  };
  const line = (x, y, x1, y1) => {
    doc.setDrawColor("#536276");
    doc.setLineWidth(0.45);
    doc.line(x, y, x1, y1);
  };
  const wrap = (s, w, size = 10, style = "normal") => {
    font(size, style);
    return doc.splitTextToSize(clean(s), w);
  };
  const heading = (s, y) => text(s, left, y, 14, "bold", navy);
  const compact = items.length > 9;
  const size = compact ? 9 : 10.5;
  let y;
  function header() {
    box(left, 31, 349, 66, navy);
    box(383, 31, 178, 66, orange);
    text("VRAJABYTE TECHNOLOGIES", left + 10, 56, 17, "bold", white);
    text(
      "Digital Marketing  |  Website Development  |  CRM Solutions",
      left + 10,
      75,
      9.5,
      "italic",
      white,
    );
    text(
      "vrajabytetechnologies.vercel.app",
      left + 10,
      87,
      9.5,
      "italic",
      white,
    );
    text("QUOTATION", 395, 58, 16, "bold", navy);
    text(ref, 395, 79, 11, "bold", navy);
    const project =
      items.length === 1
        ? items[0][0]
        : "Combined services (" + items.length + ")";
    const name = clean(client || "").slice(0, 80) || "Prospective client";
    const rows = [
      ["Quotation No.", ref, "Date", date],
      ["Client Name", name, "Project", project],
    ];
    y = 104;
    for (const [a, b, c, d] of rows) {
      const unicode = /[^\x20-\x7e]/.test(b);
      const lines = unicode ? [] : wrap(b, 162);
      const height = Math.max(23, lines.length * 12 + 9);
      box(left, y, width, height, white, true);
      for (const x of [114, 290, 349]) line(x, y, x, y + height);
      text(a, left + 6, y + 15, 10, "bold");
      if (unicode) clientLabel(doc, b, 120, y + 15, 162);
      else lines.forEach((l, i) => text(l, 120, y + 15 + i * 12));
      text(c, 297, y + 15, 10, "bold");
      text(d, 356, y + 15);
      y += height;
    }
    y += 18;
    text(
      "Thank you for considering VrajaByte Technologies. Here is the proposed scope and starting price for your project.",
      left,
      y,
      10,
    );
    y += 24;
  }
  function scope() {
    heading("Scope of Services & Features", y);
    y += 7;
    box(left, y, width, 21, navy);
    text("Module", left + 6, y + 14, 10, "bold", white);
    text("Included Features", 164, y + 14, 10, "bold", white);
    text("Starting Price", right - 7, y + 14, 10, "bold", white, "right");
    y += 21;
  }
  header();
  scope();
  for (const [index, [name, value, monthly]] of items.entries()) {
    const desc =
      features[name]?.join("  /  ") || "Scope to be confirmed with the client.";
    const cells = [wrap(name, 112, size, "bold"), wrap(desc, 275, size)];
    const h = Math.max(
      compact ? 20 : 30,
      Math.max(...cells.map((c) => c.length)) * (size + 2) + 9,
    );
    if (y + h > 777) {
      doc.addPage();
      header();
      scope();
    }
    box(left, y, width, h, index % 2 ? "#f0f3f7" : white, true);
    for (const x of [157, 448]) line(x, y, x, y + h);
    cells.forEach((lines, col) =>
      lines.forEach((l, i) =>
        text(
          l,
          col ? 164 : left + 6,
          y + size + 5 + i * (size + 2),
          size,
          col ? "normal" : "bold",
        ),
      ),
    );
    text(
      value == null ? "Custom quote" : cash(value) + (monthly ? " / mo" : ""),
      right - 7,
      y + size + 5,
      size,
      "bold",
      ink,
      "right",
    );
    y += h;
  }
  const total = (m) =>
    items.reduce((n, [, v, f]) => n + (!!f === m ? (v ?? 0) : 0), 0);
  const once = total(false),
    monthly = total(true),
    custom = items.some(([, v]) => v === null);
  const rows = [];
  if (once) rows.push(["One-time project charges", cash(once)]);
  if (monthly) rows.push(["Monthly service fees", cash(monthly) + " / month"]);
  if (custom) rows.push(["AI video production", "Quoted separately"]);
  rows.push(["Special discount", "None applied"]);
  rows.push([
    once && monthly
      ? "First month including setup"
      : monthly
        ? "Monthly estimate"
        : "Project estimate",
    once || monthly
      ? cash(once + monthly) + (custom ? " + video quote" : "")
      : "Custom quote",
  ]);
  if (y + rows.length * 22 + 234 > 799) {
    doc.addPage();
    header();
  } else y += 24;
  heading("Commercial Summary", y);
  y += 7;
  rows.forEach(([title, value], i) => {
    const end = i === rows.length - 1;
    box(left, y, width, 22, end ? "#fff0df" : white, true);
    if (end) box(left, y, width, 1.4, orange);
    line(361, y, 361, y + 22);
    text(title, left + 7, y + 15, 10.5, "bold");
    text(value, right - 7, y + 15, end ? 11 : 10.5, "bold", ink, "right");
    y += 22;
  });
  y += 24;
  heading("Terms & Conditions", y);
  y += 17;
  const terms = [
    "This is a starting estimate. We will confirm deliverables, timing and the final price in writing before work begins.",
    "We will discuss changes to the agreed scope and get your approval before adding any charges.",
    "Ad spend, domain registration, hosting, messaging, paid APIs and other third-party costs are separate.",
    "Please provide the content, access and feedback needed to complete the work.",
  ];
  terms.forEach((s, i) => {
    text(i + 1 + ".", left + 1, y, 10, "bold");
    wrap(s, width - 18, 10).forEach((l) => {
      text(l, left + 15, y);
      y += 12;
    });
    y += 3;
  });
  y += 14;
  box(left, y, 349, 63, navy);
  box(383, y, 178, 63, orange);
  text("Warm regards,", left + 10, y + 15, 10, "italic", white);
  text("VRAJABYTE TECHNOLOGIES", left + 10, y + 31, 11, "bold", white);
  text(
    "vrajabytetechnologies@gmail.com  |  +91 73046 03314",
    left + 10,
    y + 48,
    10,
    "italic",
    white,
  );
  text("Authorised Signatory", 395, y + 17, 10.5, "bold", ink);
  text("Signature & Stamp", 395, y + 52, 10, "italic", ink);
  const count = doc.getNumberOfPages();
  for (let n = 1; n <= count; n++) {
    doc.setPage(n);
    text(
      ref + "     /     " + n + " of " + count,
      right,
      817,
      9,
      "normal",
      navy,
      "right",
    );
  }
  return doc;
}
