import { motion } from "framer-motion";

const trophies = Array.from({ length: 12 });

function TrophyRain() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {trophies.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: "100vh",
            x: Math.random() * window.innerWidth,
            opacity: 0,
            scale: 0.6,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 1, 1, 0],
            scale: [0.6, 1, 0.8],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeOut",
          }}
          className="absolute text-3xl"
        >
          🏆
        </motion.div>
      ))}
    </div>
  );
}

export default TrophyRain;