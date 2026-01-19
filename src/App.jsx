import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";

import useScrollToHash from "./hooks/useScrollToHash";
import useScrollToTopOnRoute from "./hooks/useScrollToTopOnRoute";

/* 👇 This component lives INSIDE the Router */
function AppRoutes({ theme, onToggleTheme }) {
  // ✅ NOW this hook is inside <BrowserRouter>
  useScrollToHash();
  useScrollToTopOnRoute();

  return (
    <div data-theme={theme}>
      <Header onToggleTheme={onToggleTheme} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("professional");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "professional" ? "friendly" : "professional"));
  };

  return (
    <BrowserRouter>
      <AppRoutes theme={theme} onToggleTheme={toggleTheme} />
    </BrowserRouter>
  );
}

export default App;
