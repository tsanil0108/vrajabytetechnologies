import { groups } from "../../catalog.js";
export const wa = "https://wa.me/917304603314";
export const money = (n) => "₹" + n.toLocaleString("en-IN");
export const services = groups.flatMap((g) => g[2]);
export const price = ([, v, m]) =>
  v === null ? "Custom quote" : money(v) + (m ? " / month" : "");
export const note =
  "Starting prices in INR. Ad spend, domains, hosting and third-party fees are separate. Final pricing depends on scope.";
export function toggleSelection(set, s) {
  set((old) =>
    old.includes(s)
      ? old.filter((k) => k !== s)
      : [
          ...old.filter(
            (k) =>
              !(
                k.endsWith("Ads") &&
                s.endsWith("Ads") &&
                (k.includes("+") || s.includes("+"))
              ),
          ),
          s,
        ],
  );
}
