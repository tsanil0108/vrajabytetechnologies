import Tips from "./components/Tips";

import { catalog, pagePath } from "./catalog.js";
import CookieChoices from "./components/CookieChoices";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import Guide from "./pages/Guide";
import { guides } from "./data/guides";
import "./studio.css";
import "./motion.css";
import "./refresh.css";
import "./styles/workflow.css";
import "./styles/media.css";
import "./styles/estimates.css";

import "./styles/experience.css";
import "./styles/showroom.css";
export default function App({ path = globalThis.location?.pathname || "/" }) {
  const guide = guides.find((g) => g.path === path.replace(/\/?$/, "/"));

  const entry = catalog.find((c) => pagePath(c) === path.replace(/\/?$/, "/"));
  return (
    <>
      {guide ? (
        <Guide guide={guide} />
      ) : entry ? (
        <ServicePage entry={entry} />
      ) : (
        <Home />
      )}
      <CookieChoices />
      <Tips />
    </>
  );
}
