const BASE_URL = import.meta.env.VITE_API_URL;

// 📥 GET leaderboard
export const getScores = async () => {
  const res = await fetch(BASE_URL);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch scores");
  }

  return data;
};

// 📤 POST score
export const createScore = async (payload) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data?.message || "Failed to save score");
  }

  return data;
};