import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import AbacusLoader from "./components/AbacusLoader/AbacusLoader";
import ScrollTop from "./components/ScrollTop/ScrollTop";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <PageLoaderWrapper />
    </Router>
  );
}

function PageLoaderWrapper() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setLoading(true);
    setVisible(true);

    const timer = setTimeout(() => setLoading(false), 3000);
    const fadeTimer = setTimeout(() => setVisible(false), 3400);

    return () => {
      clearTimeout(timer);
      clearTimeout(fadeTimer);
    };
  }, [location]);

  return (
    <>
      {visible && (
        <div className={`loader-overlay ${loading ? "fade-in" : "fade-out"}`}>
          <AbacusLoader />
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <ScrollTop />
    </>
  );
}

export default App;
