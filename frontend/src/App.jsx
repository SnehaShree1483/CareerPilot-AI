import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { useTheme } from "./context/ThemeContext";
import Hero from "./components/Hero";
import Features from "./components/Features";
import PilotSection from "./components/PilotSection";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";

import Login from "./pages/Login";

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <PilotSection />
    </>
  );
}

function App() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-slate-950" : "bg-slate-50"
      }`}
    >
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;