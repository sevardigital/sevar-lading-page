import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import PrivacyPage from "./pages/PrivacyPage";
import { resolveRoute } from "./routes";

function App({ pathname }) {
  const { page, isPrivacy } = resolveRoute(pathname);
  if (isPrivacy) return <PrivacyPage />;
  return page ? <ServicePage service={page} /> : <Home />;
}

export default App;
