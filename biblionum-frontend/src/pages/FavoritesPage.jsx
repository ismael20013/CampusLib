// FavoritesPage.jsx
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { basculerFavori, listerMesFavoris } from "../api/resources";
import { FadeIn } from "../components/motion";
import { conteneurCascade } from "../components/motionVariants";
import ResourceCard from "../components/ResourceCard";

export default function FavoritesPage() {
  const [favoris, setFavoris] = useState(null);

  function charger() {
    listerMesFavoris().then((data) => setFavoris(data.results || data));
  }

  useEffect(() => { charger(); }, []);

  async function gererFavori(id) {
    await basculerFavori(id);
    setFavoris((f) => f.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-8">
      <FadeIn className="flex items-center gap-3">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-error/10 text-error">
          <Heart size={20} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mes favoris</h1>
          <p className="text-base-content/50 text-sm">{favoris?.length ?? "..."} ressource(s) sauvegardée(s)</p>
        </div>
      </FadeIn>

      {favoris === null ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="rounded-2xl border border-base-300/60 h-44 animate-pulse" />)}
        </div>
      ) : favoris.length === 0 ? (
        <FadeIn className="rounded-2xl border border-dashed border-base-300 p-12 text-center">
          <p className="text-base-content/50">Aucun favori pour l'instant — ajoutez-en depuis une fiche ressource.</p>
        </FadeIn>
      ) : (
        <motion.div initial="initial" animate="animate" variants={conteneurCascade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favoris.map((r) => <ResourceCard key={r.id} ressource={r} onBasculerFavori={gererFavori} />)}
        </motion.div>
      )}
    </div>
  );
}