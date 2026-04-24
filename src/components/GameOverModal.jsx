import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { createScore } from "../apis/scores.api";

/* =========================
   🎯 TROPHIES
========================= */
function useTrophies(count = 18) {
  return useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      duration: 4 + Math.random() * 3,
      delay: Math.random() * 2,
      scale: 0.5 + Math.random() * 0.6,
      rotate: Math.random() * 360,
    }));
  }, []);
}

/* =========================
   🎉 BACKGROUND
========================= */
function TrophyBackground() {
  const trophies = useTrophies();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {trophies.map((t, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl opacity-30"
          style={{ left: `${t.left}%` }}
          initial={{ y: "110vh", opacity: 0, scale: t.scale }}
          animate={{
            y: "-20vh",
            opacity: [0, 1, 0],
            rotate: t.rotate + 360,
          }}
          transition={{
            duration: t.duration,
            delay: t.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          🏆
        </motion.div>
      ))}
    </div>
  );
}

/* =========================
   🎮 MODAL
========================= */
function GameOverModal({
  isOpen,
  score,
  averageScore,
  onBack,
  onRestart,
}) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSave = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Name is required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await createScore({
        name: trimmedName,
        score,
        average: Number(averageScore),
      });

      toast.success("Score saved!");

      navigate("/"); // ✅ SUCCESS NAVIGATION

    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleRestart = () => {
    window.location.reload();
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* 🌟 BACKGROUND */}
        <TrophyBackground />

        {/* 🧠 MODAL */}
        <motion.div
          className="relative z-10 w-[420px] text-center bg-white rounded-2xl p-8 shadow-2xl"
          initial={{ scale: 0.6, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.6, opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 180, damping: 16 }}
        >
          <h2 className="text-2xl font-bold text-red-500">
            Game Over
          </h2>

          <p className="mt-4 text-lg">
            Final Score: <b>{score}</b>
          </p>

          <p className="text-lg">
            Average: <b>{averageScore}</b>
          </p>

          {/* INPUT */}
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(""); // clear error while typing
            }}
            className="mt-4 w-full px-4 py-2 border rounded-lg text-center"
          />

          {/* ERROR MESSAGE */}
          {error && (
            <p className="mt-2 text-sm text-red-500 font-medium">
              {error}
            </p>
          )}

          {/* SAVE BUTTON */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="mt-4 w-full px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            {saving ? "Saving..." : "💾 Save Score"}
          </button>

          {/* ACTIONS */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={handleRestart}
              className="px-5 py-2 bg-green-600 text-white rounded-lg"
            >
              🔁 Play Again
            </button>

            <button
              onClick={()=>navigate("/")}
              className="px-5 py-2 bg-black text-white rounded-lg"
            >
              🏠 Home
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export default GameOverModal;