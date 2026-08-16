import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../lib/api";
import { getResumeAnalysis } from "../lib/ai";

function Dashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [resume, setResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  async function uploadResume() {
  if (!selectedFile) {
    alert("Please select a PDF first.");
    return;
  }

  const userId = localStorage.getItem("userId");

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    const response = await fetch(
      `${API_BASE_URL}/upload-resume?user_id=${userId}`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    alert(result.message);

    window.location.reload();

  } catch (error) {
    console.log(error);
  }
}

  useEffect(() => {
    console.log("Analysis:", analysis);
  }, [analysis]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      navigate("/login");
      return;
    }

    // Fetch Profile
    fetch(`${API_BASE_URL}/profile/${userId}`)
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.log(err));

    // Fetch Resume
    fetch(`${API_BASE_URL}/resume/${userId}`)
      .then((res) => res.json())
      .then((data) => setResume(data))
      .catch((err) => console.log(err));

    // Fetch AI Analysis
    async function loadAnalysis() {
      try {
        console.log("User ID:", userId);

        const data = await getResumeAnalysis(userId);

        console.log("AI DATA:", data);

        setAnalysis(data.analysis);
      } catch (error) {
        console.log(error);
      }
    }

    loadAnalysis();

  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

     {/* Header */}

<div className="flex justify-between items-center mb-10">

  <div>
    <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
      CareerPilot AI Dashboard
    </h1>

    <p className="text-gray-400 text-sm mt-2">
      Empowering your career with AI-driven insights.
    </p>
  </div>

  <button
    onClick={() => {
      localStorage.removeItem("userId");
      navigate("/login");
    }}
    className="bg-red-500 hover:bg-red-600 transition-all duration-300 px-5 py-2 rounded-xl font-medium shadow-lg"
  >
    Logout
  </button> 

</div>

<p className="text-lg text-gray-300 mb-8">
  👋 Welcome back,{" "}
  <span className="font-semibold text-indigo-400">
    {profile ? profile.full_name : "Captain"}
  </span>
</p>
      {/* Top Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Resume */}

<div className="bg-slate-900 p-6 rounded-3xl">

  <h3 className="text-gray-400 mb-4">
    📄 Resume
  </h3>

  {resume?.file_name ? (
    <>
      <p className="text-base font-semibold text-indigo-400">
        {resume.file_name}
      </p>

      <p className="text-sm text-gray-400 mt-2">
        Uploaded Successfully
      </p>

      <button
        onClick={() =>
          window.open(
            `${API_BASE_URL}${resume.file_url}`,
            "_blank"
          )
        }
        className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl"
      >
        👁 View Resume
      </button>
    </>
  ) : (
    <p className="text-gray-400">
      No Resume Uploaded
    </p>
  )}

  <div className="mt-5">
    <input
      type="file"
      accept=".pdf"
      onChange={(e) => setSelectedFile(e.target.files[0])}
      className="mb-3 block text-sm text-gray-300"
    />

    <button
      onClick={uploadResume}
      className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl"
    >
      📤 Upload New Resume
    </button>
  </div>

</div>

        {/* Resume Score */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h3 className="text-gray-400 mb-2">
            Resume Score
          </h3>

          <p className="text-2xl font-bold text-violet-400">
            {analysis ? `${analysis.resume_score}%` : "..."}
          </p>

        </div>

        {/* ATS Score */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h3 className="text-gray-400 mb-2">
            ATS Score
          </h3>

          <p className="text-2xl font-bold text-blue-400">
            {analysis ? `${analysis.ats_score}%` : "..."}
          </p>

        </div>

        {/* Roles */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h3 className="text-gray-400 mb-2">
            Best Role
          </h3>

          <p className="text-xl font-bold text-green-400">
            {analysis
              ? analysis.recommended_roles[0]
              : "..."}
          </p>

        </div>

      </div>

      {/* Bottom Cards */}

      <div className="grid lg:grid-cols-3 gap-6 mt-10">

        {/* Suggestions */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h2 className="text-xl font-bold mb-4">
            🤖 AI Suggestions
          </h2>

          <ul className="space-y-3 text-gray-400">

            {analysis ? (
              analysis.suggestions.map((item, index) => (
                <li key={index}>
                  • {item}
                </li>
              ))
            ) : (
              <li>Loading...</li>
            )}

          </ul>

        </div>

        {/* Strengths */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h2 className="text-xl font-bold mb-4">
            💪 Strengths
          </h2>

          <ul className="space-y-3 text-gray-400">

            {analysis ? (
              analysis.strengths.map((item, index) => (
                <li key={index}>
                  ✔ {item}
                </li>
              ))
            ) : (
              <li>Loading...</li>
            )}

          </ul>

        </div>

        {/* Weaknesses */}

        <div className="bg-slate-900 p-6 rounded-3xl">

          <h2 className="text-xl font-bold mb-4">
            ⚠ Needs Improvement
          </h2>

          <ul className="space-y-3 text-gray-400">

            {analysis ? (
              analysis.weaknesses.map((item, index) => (
                <li key={index}>
                  • {item}
                </li>
              ))
            ) : (
              <li>Loading...</li>
            )}

          </ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;