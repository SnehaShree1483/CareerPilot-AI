import Button from "./Button";
import { useTheme } from "../context/ThemeContext";

function PilotSection() {
      const { darkMode } = useTheme();
  return (
    <section className="px-8 py-32">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <span className="px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300">
            Meet Pilot ✈️
          </span>

          <h2
  className={`text-5xl font-bold mt-8 mb-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
            Your personal AI career companion.
          </h2>

          <p
  className={`text-xl mb-8 ${
    darkMode ? "text-gray-400" : "text-gray-600"
  }`}
>
            Hi, I'm Pilot. I'm here to help you prepare smarter,
            interview better, and achieve your dream career.
          </p>

          <div
  className={`space-y-4 ${
    darkMode ? "text-gray-300" : "text-gray-700"
  }`}
>
            <p>✅ Analyze your resume instantly</p>
            <p>✅ Generate interview questions</p>
            <p>✅ Build personalized career roadmaps</p>
            <p>✅ Track your growth and progress</p>
          </div>

          <div className="mt-10">
            <Button>
              Talk to Pilot
            </Button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="w-80 h-80 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-500 flex items-center justify-center shadow-[0_0_100px_rgba(99,102,241,0.4)] float-animation">

            <div className="text-8xl">
              ✈️
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default PilotSection;