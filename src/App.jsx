import { Suspense, lazy, useState } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Layout from "./components/landing/Layout";
import InitialHandwritingLoader from "./components/landing/InitialHandwritingLoader";

const OnboardingPage = lazy(() => import("./pages/OnboardingPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));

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
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/onboard" element={<OnboardingPage />} />
            <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
