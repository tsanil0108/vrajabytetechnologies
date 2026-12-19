import { useState, useEffect } from "react";
import { services } from "../features/quote/pricing";
const key = "vb_preferences";
const bucket = "vb_estimates_v1";
export function consent() {
  try {
    return (
      document.cookie
        .split("; ")
        .find((c) => c.startsWith(key + "="))
        ?.split("=")[1] || null
    );
  } catch {
    return null;
  }
}
export function savePreference(allow) {
  try {
    document.cookie =
      key +
      "=" +
      (allow ? "allow" : "essential") +
      "; Path=/; Max-Age=15552000; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  } catch {
    /* Storage may be disabled. */
  }
  if (!allow) {
    try {
      localStorage.removeItem(bucket);
    } catch {
      /* Never block the calculator. */
    }
  }
  window.dispatchEvent(new Event("vb-preferences"));
}
function read() {
  if (consent() !== "allow") return {};
  try {
    const records = JSON.parse(localStorage.getItem(bucket) || "{}");
    const current = Object.fromEntries(
      Object.entries(records).filter(
        ([, r]) => r?.expires > Date.now() && Array.isArray(r.services),
      ),
    );
    if (Object.keys(current).length !== Object.keys(records).length)
      localStorage.setItem(bucket, JSON.stringify(current));
    return current;
  } catch {
    return {};
  }
}
export function useEstimate(initial = []) {
  const page = initial[0] || "home";
  const [selected, set] = useState(() => {
    const stored = read()[page]?.services;
    return stored
      ? services.map(([name]) => name).filter((name) => stored.includes(name))
      : initial;
  });
  useEffect(() => {
    function sync() {
      if (consent() !== "allow") return;
      try {
        const records = read();
        if (selected.length)
          records[page] = {
            services: selected,
            expires: Date.now() + 30 * 86400000,
          };
        else delete records[page];
        localStorage.setItem(bucket, JSON.stringify(records));
      } catch {
        /* Private browsing may block storage. */
      }
    }
    sync();
    window.addEventListener("vb-preferences", sync);
    return () => window.removeEventListener("vb-preferences", sync);
  }, [selected, page]);
  return [selected, set];
}
