import Button from "./Button";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
function Hero() {
    const { darkMode } = useTheme();
  return (
    <>
      <Navbar />

      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <h1
  className={`text-7xl md:text-9xl font-bold mb-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
  >
            CareerPilot
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
              {" "}AI
            </span>
          </h1>

          <p
  className={`text-2xl mb-6 ${
    darkMode ? "text-gray-300" : "text-gray-700"
  }`}
>
            AI by your side, success as your guide.
          </p>

          <p
  className={`text-lg mb-12 ${
    darkMode ? "text-gray-400" : "text-gray-600"
  }`}
>
            Prepare smarter. Interview better. Get hired faster.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>
              Get Started
            </Button>

            <Link to="/login">
  <Button variant="secondary">
    Login
  </Button>
</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;