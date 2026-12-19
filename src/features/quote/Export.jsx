import { useState } from "react";
export default function Export({ data }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  async function save() {
    try {
      setBusy(true);
      setError(false);
      const { makeQuotation } = await import("./pdf");
      const doc = makeQuotation(data);
      doc.save(data.ref + ".pdf");
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button className="downloadQuote" disabled={busy} onClick={save}>
        {busy ? "Preparing…" : "Download PDF ↓"}
      </button>
      {error && (
        <span role="alert">
          Couldn’t create the PDF. Please retry or{" "}
          <button onClick={() => window.print()}>print this estimate</button>.
        </span>
      )}
    </>
  );
}
