import { useState } from "react";
import { consent, savePreference } from "../data/preferences";
export default function CookieChoices() {
  const [choice, set] = useState(consent);
  const [visible, show] = useState(!choice && typeof document !== "undefined");
  const [details, more] = useState(false);
  function decide(allow) {
    savePreference(allow);
    set(allow ? "allow" : "essential");
    show(false);
    more(false);
  }
  return (
    <>
      <div className="privacyBar">
        <button
          onClick={() => {
            show(true);
            more(true);
          }}
        >
          Cookie settings
        </button>
        <span>© VrajaByte Technologies</span>
      </div>
      {visible && (
        <aside className="privacyBox" aria-label="Cookie choices">
          <div>
            <strong>Remember your estimate?</strong>
            <p>
              We use a cookie to remember your choice. If you accept, we’ll also
              save the services you select on this device.{" "}
              <button
                className="learnCookies"
                aria-expanded={details}
                onClick={() => more(!details)}
              >
                {details ? "Less" : "Details"}
              </button>
            </p>
            {details && (
              <p>
                Your choice lasts six months. Optional storage keeps only the
                service list for 30 days. Rejecting clears saved lists. Your
                name, phone and email aren’t saved here. You can change this in
                Cookie settings.
                {choice && (
                  <b>
                    {" "}
                    Current choice:{" "}
                    {choice === "allow" ? "Accepted" : "Essential only"}.
                  </b>
                )}
              </p>
            )}
          </div>
          <div className="privacyActions">
            <button onClick={() => decide(false)}>Reject optional</button>
            <button onClick={() => decide(true)}>Accept cookies</button>
          </div>
        </aside>
      )}
    </>
  );
}
