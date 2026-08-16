import API_BASE_URL from "./api";

export async function getResumeAnalysis(userId) {
  const response = await fetch(
    `${API_BASE_URL}/analyze-resume/${userId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch analysis");
  }

  return await response.json();
}