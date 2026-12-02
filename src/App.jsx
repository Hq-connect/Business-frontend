import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import OnboardingPage from "./pages/OnboardingPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import Layout from "./components/landing/Layout";
import InitialHandwritingLoader from "./components/landing/InitialHandwritingLoader";

function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <>
      {!loadingDone && (
        <InitialHandwritingLoader
          penSpeed="normal"
          inkColor="#FFFFFF"
          penSize="medium"
          showPen
          onComplete={() => setLoadingDone(true)}
        />
      )}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboard" element={<OnboardingPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
