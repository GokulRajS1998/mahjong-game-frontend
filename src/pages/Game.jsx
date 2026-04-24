import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Tile from "../components/Tile";
import { generateHand, getTotal, playRound } from "../services/gameService";
import bgImage from "../../assets/mahjong.jpg";
import { motion } from "framer-motion";
import GameOverModal from "../components/GameOverModal";

const MAX_ROUNDS = 15;

function Game({ onBack }) {
  const [currentHand, setCurrentHand] = useState(generateHand);
  const [previousHand, setPreviousHand] = useState(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [changes, setChanges] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const [drawCount, setDrawCount] = useState(40);
  const [discardCount, setDiscardCount] = useState(0);

  const currentTotal = getTotal(currentHand);
  const averageScore = (score / round).toFixed(2);

  const containerAnimation = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const handleGuess = (guess) => {
    if (gameOver) return;

    const result = playRound(currentHand, guess);

    setPreviousHand(currentHand);
    setCurrentHand(result.nextHand);
    setScore((prev) => prev + result.scoreDelta);
    setChanges(result.changes);

    if (result.isCorrect) {
      toast.success("👍 Good guess!");
    } else {
      toast.error("👎 Wrong guess!");
    }

    const nextRound = round + 1;

    setDrawCount((prev) => Math.max(0, prev - 2));
    setDiscardCount((prev) => prev + 2);

    if (nextRound > MAX_ROUNDS || result.gameOver) {
      setGameOver(true);
    } else {
      setRound(nextRound);
    }
  };

  return (
    <div
      className="min-h-screen lg:h-screen px-3 sm:px-6 py-4 bg-cover bg-center bg-no-repeat relative overflow-y-auto lg:overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 flex items-center justify-center min-h-full">
        <Toaster position="top-center" />

        {/* GRID */}
        <div className="w-full max-w-7xl lg:h-[80vh] grid grid-cols-1 lg:grid-cols-[1fr_3fr_1fr] gap-4 lg:gap-6">

          {/* ================= LEFT PANEL (DESKTOP ONLY) ================= */}
          <div className="hidden lg:flex bg-white/90 backdrop-blur rounded-2xl shadow-xl p-5 flex-col justify-between h-full">
            <div>
              <h2 className="text-sm text-gray-500 uppercase mb-4">
                Stats
              </h2>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500">Score</p>
                  <p className="text-2xl font-bold">{score}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500">Round</p>
                  <p className="text-xl font-bold">
                    {round}/{MAX_ROUNDS}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl text-center">
                  <p className="text-xs text-gray-500">Avg</p>
                  <p className="text-xl font-bold">{averageScore}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= CENTER ================= */}
          <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl p-4 sm:p-8 flex flex-col lg:h-full">

            {/* 🧠 MOBILE STATS BAR */}
            <div className="flex lg:hidden justify-between bg-slate-100 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700 mb-4">
              <span>⭐ {score}</span>
              <span>🎮 {round}/{MAX_ROUNDS}</span>
              <span>📊 {averageScore}</span>
            </div>

            {/* HEADER */}
            <div className="flex justify-between items-center border-b pb-4">
              <h1 className="text-lg sm:text-2xl font-bold">
                🎴 Hand Betting Game
              </h1>
              <button
                onClick={onBack}
                className="text-sm text-gray-500 hover:text-black"
              >
                Back
              </button>
            </div>

            {/* GAME */}
            <div className="flex flex-col space-y-6 text-center mt-4">

              {/* CURRENT HAND */}
              <div className="px-4 sm:px-6 py-5 bg-slate-50 rounded-xl border">

                <h2 className="text-sm text-gray-500 uppercase">
                  Current Hand
                </h2>

                <motion.div
                  variants={containerAnimation}
                  initial="hidden"
                  animate="show"
                  className="flex flex-wrap justify-center gap-3 sm:gap-6 lg:gap-8 mt-4 sm:mt-6"
                >
                  {currentHand.map((tile) => (
                    <Tile key={tile.id} tile={tile} size="xl" />
                  ))}
                </motion.div>

                <p className="text-xl sm:text-2xl font-bold mt-4">
                  Total: {currentTotal}
                </p>
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6">
                <button
                  onClick={() => handleGuess("higher")}
                  disabled={gameOver}
                  className="px-6 sm:px-10 py-3 rounded-xl bg-green-600 text-white font-semibold text-base sm:text-lg"
                >
                  ↑ Higher
                </button>

                <button
                  onClick={() => handleGuess("lower")}
                  disabled={gameOver}
                  className="px-6 sm:px-10 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-base sm:text-lg"
                >
                  ↓ Lower
                </button>
              </div>
            </div>

            <GameOverModal
              isOpen={gameOver}
              score={score}
              averageScore={averageScore}
              onBack={onBack}
              onRestart={() => window.location.reload()}
            />
          </div>

          {/* ================= RIGHT PANEL (DESKTOP ONLY) ================= */}
          <div className="hidden lg:flex flex-col gap-6 h-full">

            {/* DECK */}
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 text-center flex-1">
              <h2 className="text-xs tracking-widest text-gray-500 uppercase mb-6">
                Deck Status
              </h2>

              <div className="flex justify-between bg-white/70 rounded-xl px-4 py-3 border">
                <span>🃏 Draw</span>
                <span className="font-bold text-blue-600">{drawCount}</span>
              </div>

              <div className="flex justify-between bg-white/70 rounded-xl px-4 py-3 border mt-4">
                <span>🗑️ Discard</span>
                <span className="font-bold text-red-500">{discardCount}</span>
              </div>
            </div>

            {/* PREVIOUS HAND */}
            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 text-center flex-1">
              <h2 className="text-xs tracking-widest text-gray-500 uppercase mb-4">
                Previous Hand
              </h2>

              {previousHand ? (
                <div className="flex flex-wrap justify-center gap-3 opacity-80">
                  {previousHand.map((tile) => (
                    <Tile
                      key={tile.id}
                      tile={tile}
                      disableAnimation
                      size="large"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  No previous hand
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Game;