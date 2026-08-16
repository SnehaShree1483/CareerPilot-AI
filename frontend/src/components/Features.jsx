import FeatureCard from "./FeatureCard";
import { useTheme } from "../context/ThemeContext";

function Features() {
    const { darkMode } = useTheme();
  return (
    <section className="px-8 py-32">

      <div className="max-w-7xl mx-auto">

        <h2
  className={`text-5xl font-bold text-center mb-6 ${
    darkMode ? "text-white" : "text-slate-900"
  }`}
>
  Everything you need to launch your career
</h2>

<p
  className={`text-center mb-20 text-xl ${
    darkMode ? "text-gray-400" : "text-gray-600"
  }`}
>
  Powered by Pilot, your personal AI career companion.
</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <FeatureCard
            icon="📄"
            title="Resume Analyzer"
            description="Get instant AI feedback on your resume."
          />

          <FeatureCard
            icon="🎤"
            title="AI Interview Coach"
            description="Practice interviews and improve confidence."
          />

          <FeatureCard
            icon="🧭"
            title="Career Navigator"
            description="Discover your ideal career path."
          />

          <FeatureCard
            icon="🧠"
            title="Aptitude Arena"
            description="Sharpen your aptitude skills with challenges."
          />

          <FeatureCard
            icon="🤖"
            title="Meet Pilot"
            description="Your AI companion guiding you toward success."
          />

          <FeatureCard
            icon="📈"
            title="Progress Tracking"
            description="Measure and celebrate your career growth."
          />

        </div>
      </div>
    </section>
  );
}

export default Features;