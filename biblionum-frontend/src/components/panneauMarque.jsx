import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export default function PanneauMarque({ titre, texte }) {
  return (
    <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-primary via-primary to-teal-900 text-primary-content flex-col justify-between p-12">
      {/* Formes floues animées en fond — donnent de la profondeur sans photo */}
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-secondary/30 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent/20 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex items-center gap-2.5"
      >
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/15 backdrop-blur">
          <BookOpen size={18} />
        </div>
        <span className="text-lg font-bold tracking-tight">CampusLib</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="relative z-10"
      >
        <h2 className="text-3xl font-bold tracking-tight leading-tight mb-3">{titre}</h2>
        <p className="text-primary-content/70 text-lg leading-relaxed max-w-sm">{texte}</p>
      </motion.div>

      <div className="relative z-10 text-xs text-primary-content/40">
        IAI Cameroun · Centre d'Excellence Technologique Paul BIYA
      </div>
    </div>
  );
}