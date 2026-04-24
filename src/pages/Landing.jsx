import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getScores } from "../apis/scores.api";

/* =========================
   🀄 FLOATING BACKGROUND
========================= */
function MahjongBackground() {
  const tiles = Array.from({ length: 16 });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {tiles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10 text-2xl sm:text-3xl"
          style={{
            left: `${Math.random() * 100}%`,
          }}
          initial={{ y: "110vh", rotate: 0 }}
          animate={{ y: "-20vh", rotate: 360 }}
          transition={{
            duration: 8 + Math.random() * 6,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          🀄
        </motion.div>
      ))}
    </div>
  );
}

/* =========================
   🎮 LANDING
========================= */
function Landing() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getScores();
        setLeaderboard(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-black px-4">

      {/* 🌌 BACKGROUND */}
      <MahjongBackground />

      {/* ✨ SOFT GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-72 h-72 bg-purple-500/20 blur-3xl rounded-full top-10 left-10 animate-pulse" />
        <div className="absolute w-72 h-72 bg-blue-500/20 blur-3xl rounded-full bottom-10 right-10 animate-pulse" />
      </div>

      {/* 🎴 MAIN CARD */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl border border-white/30"
      >

        {/* 🀄 TITLE SECTION */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            🀄 Mahjong Battle
          </h1>

          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Predict the next hand. Higher or lower — trust your instincts.
          </p>
        </div>

        {/* 🎮 START BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/game")}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-slate-900 to-slate-700 py-3 font-semibold text-white shadow-lg hover:shadow-xl transition"
        >
          🚀 Start Game
        </motion.button>

        {/* 🏆 LEADERBOARD */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              🏆 Leaderboard
            </h2>
          </div>

          {loading ? (
            <p className="mt-4 text-sm text-gray-500">Loading...</p>
          ) : (
            <ul className="mt-4 space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {leaderboard.map((entry, i) => (
                <motion.li
                  key={entry._id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 hover:bg-slate-200 transition"
                >
                  <span className="font-medium text-slate-800">
                    {entry.name}
                  </span>

                  <span className="font-bold text-slate-900">
                    {entry.score}
                  </span>
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        {/* FOOTER TEXT */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Tap start and test your prediction skills ⚡
        </p>
      </motion.div>
    </div>
  );
}

export default Landing;