import { catalog, pagePath } from "./catalog.js";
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

export default function App({ path = globalThis.location?.pathname || "/" }) {
  const guide = guides.find((g) => g.path === path.replace(/\/?$/, "/"));
  if (guide) return <Guide guide={guide} />;
  const entry = catalog.find((c) => pagePath(c) === path.replace(/\/?$/, "/"));
  return entry ? <ServicePage entry={entry} /> : <Home />;
}
