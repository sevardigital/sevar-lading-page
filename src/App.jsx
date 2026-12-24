import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import SavingsCalculatorPage from "./pages/SavingsCalculatorPage";
import PrivacyPage from "./pages/PrivacyPage";
import ConsentBanner from "./components/ConsentBanner";
import { resolveRoute } from "./routes";

function Page({ pathname }) {
  const { page, isPrivacy, isCalculator } = resolveRoute(pathname);
  if (isPrivacy) return <PrivacyPage />;
  if (isCalculator) return <SavingsCalculatorPage />;
  return page ? <ServicePage service={page} /> : <Home />;
}

function App({ pathname }) {
  return (
    <>
      <Page pathname={pathname} />
      <ConsentBanner />
    </>
  );
}

export default App;
