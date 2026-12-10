import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, FileText, GraduationCap } from "lucide-react";

function FondAnime() {
  // Respecte le réglage système « réduire les animations » (accessibilité)
  const reduit = useReducedMotion();
  const boucle = (animation, duree) =>
    reduit ? {} : { animate: animation, transition: { duration: duree, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-base-100 via-base-200 to-base-100" />

      {/* Trame de points, estompée vers les bords */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(47,107,62,0.15) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <motion.div
        {...boucle({ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }, 14)}
        className="absolute -top-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-primary/15 blur-3xl"
      />
      <motion.div
        {...boucle({ x: [0, -50, 0], y: [0, -60, 0] }, 17)}
        className="absolute -bottom-40 -right-24 w-[28rem] h-[28rem] rounded-full bg-secondary/30 blur-3xl"
      />
      <motion.div
        {...boucle({ x: [0, 30, 0], y: [0, -30, 0] }, 20)}
        className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
      />

      {[
        { Icone: BookOpen, position: "top-[14%] left-[12%]", duree: 9 },
        { Icone: GraduationCap, position: "bottom-[18%] left-[20%]", duree: 11 },
        { Icone: FileText, position: "top-[22%] right-[14%]", duree: 10 },
      ].map(({ Icone, position, duree }) => (
        <motion.div
          key={position}
          {...boucle({ y: [0, -14, 0], rotate: [-6, 6, -6] }, duree)}
          className={`absolute ${position} text-primary/15 hidden sm:block`}
        >
          <Icone size={44} strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}

export default function AuthLayout({ titre, sousTitre, children, large = false }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
      <FondAnime />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className={`relative z-10 w-full ${large ? "max-w-lg" : "max-w-md"} rounded-3xl border border-white/70 bg-base-100/80 backdrop-blur-xl shadow-2xl shadow-primary/10 p-8 sm:p-10`}
      >
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
            className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-teal-800 text-primary-content shadow-lg shadow-primary/30 mb-5"
          >
            <BookOpen size={26} />
          </motion.div>
          <h1 className="text-2xl font-bold tracking-tight">{titre}</h1>
          <p className="text-sm text-base-content/50 mt-1.5">{sousTitre}</p>
        </div>

        {children}
      </motion.div>
    </div>
  );
}