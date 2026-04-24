import { motion } from "framer-motion";

const tileAnimation = {
  hidden: {
    rotateY: 180,   // 🔥 start flipped
    opacity: 0,
    scale: 0.8,
  },
  show: {
    rotateY: 0,     // 🔥 flip to front
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function getTileStyle(type) {
  switch (type) {
    case "dragon":
      return "bg-red-100 border-red-400 text-red-700";
    case "wind":
      return "bg-blue-100 border-blue-400 text-blue-700";
    default:
      return "bg-gray-100 border-gray-300 text-gray-800";
  }
}

function getTileContent(tile) {
  if (tile.type === "dragon") return "🐉";
  if (tile.type === "wind") return "🌪️";
  return tile.value;
}

function Tile({ tile, disableAnimation, size = "normal" }) {
  const sizeClasses = {
    normal: "w-20 h-28",
    large: "w-28 h-40",
    xl: "w-36 h-52",
  };

  return (
    <motion.div
      style={{ perspective: 1000 }} // 🔥 important for 3D
      className="flex"
    >
      <motion.div
        variants={!disableAnimation ? tileAnimation : {}}
        initial={!disableAnimation ? "hidden" : false}
        animate={!disableAnimation ? "show" : false}
        whileHover={{ scale: 1.08, rotateY: 10 }}
        className={`${sizeClasses[size]} rounded-xl shadow-lg flex flex-col items-center justify-center border font-bold ${getTileStyle(tile.type)}`}
      >
        <div className="text-3xl">{getTileContent(tile)}</div>
        <div className="text-sm mt-1">{tile.value}</div>
      </motion.div>
    </motion.div>
  );
}

export default Tile;