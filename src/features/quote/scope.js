import { catalog, groups } from "../../catalog";

export const features = Object.fromEntries(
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
