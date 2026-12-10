// RecommendationsPage.jsx — identique dans l'esprit, seuls l'icône/texte/source de données changent
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { obtenirRecommandations } from "../api/recommendations";
import { basculerFavori } from "../api/resources";
import { FadeIn } from "../components/motion";
import { conteneurCascade } from "../components/motionVariants";
import ResourceCard from "../components/ResourceCard";

export default function RecommendationsPage() {
  const [recommandations, setRecommandations] = useState(null);

  useEffect(() => { obtenirRecommandations(20).then(setRecommandations); }, []);

  async function gererFavori(id) {
    await basculerFavori(id);
  }

  return (
    <div className="space-y-8">
      <FadeIn className="flex items-center gap-3">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary/20 text-secondary-content">
          <Sparkles size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Recommandé pour vous</h1>
          <p className="text-base-content/50 text-sm">Basé sur votre profil et votre historique</p>
        </div>
      </FadeIn>

      {recommandations === null ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="rounded-2xl border border-base-300/60 h-44 animate-pulse" />)}
        </div>
      ) : recommandations.length === 0 ? (
        <FadeIn className="rounded-2xl border border-dashed border-base-300 p-12 text-center">
          <p className="text-base-content/50">Consultez quelques ressources pour affiner vos recommandations.</p>
        </FadeIn>
      ) : (
        <motion.div initial="initial" animate="animate" variants={conteneurCascade} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommandations.map((r) => <ResourceCard key={r.id} ressource={r} onBasculerFavori={gererFavori} />)}
        </motion.div>
      )}
    </div>
  );
}