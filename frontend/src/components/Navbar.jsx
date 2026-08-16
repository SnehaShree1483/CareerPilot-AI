import { Plane } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 p-2 rounded-xl">
            <Plane className="w-5 h-5 text-white rotate-45" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            CareerPilot
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
              {" "}AI
            </span>
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-gray-300">

          <button className="hover:text-indigo-400 transition">
            Features
          </button>

          <button className="hover:text-indigo-400 transition">
            About
          </button>

          <button className="hover:text-indigo-400 transition">
            Contact
          </button>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;