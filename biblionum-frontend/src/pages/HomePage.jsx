import { motion } from "framer-motion";
import { Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { obtenirRecommandations } from "../api/recommendations";
import { basculerFavori, listerRessources } from "../api/resources";
import { CarteAnimee, FadeIn } from "../components/motion";
import ResourceCard from "../components/ResourceCard";
import { useAuth } from "../context/AuthContext";
//import { FadeIn } from "../components/motion"
import { conteneurCascade, itemCascade } from "../components/motionVariants";

function SquelettesCartes({ nombre = 3 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: nombre }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-base-300/60 p-5 animate-pulse">
          <div className="w-10 h-10 rounded-xl bg-base-300 mb-4" />
          <div className="h-4 bg-base-300 rounded w-3/4 mb-2" />
          <div className="h-3 bg-base-300 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { utilisateur } = useAuth();
  const [recommandations, setRecommandations] = useState(null);
  const [populaires, setPopulaires] = useState(null);

  useEffect(() => {
    obtenirRecommandations(6).then(setRecommandations);
    listerRessources({ ordering: "-nombre_telechargements", statut: "approuvee" })
      .then((data) => setPopulaires((data.results || data).slice(0, 6)));
  }, []);

  async function gererFavori(id) {
    await basculerFavori(id);
  }

  return (
    <div className="space-y-12">
      <FadeIn>
        <p className="text-sm font-semibold text-primary/70 tracking-wide uppercase mb-1">Bienvenue</p>
        <h1 className="text-4xl font-bold text-neutral tracking-tight">
          Bonjour, {utilisateur?.first_name || utilisateur?.username}
        </h1>
        <p className="text-base-content/60 mt-2 text-lg">Voici ce qui pourrait vous intéresser aujourd'hui.</p>
      </FadeIn>

      <section>
        <FadeIn delay={0.1} className="flex items-center gap-2 mb-5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
            <Sparkles size={16} />
          </div>
          <h2 className="text-xl font-semibold">Recommandé pour vous</h2>
        </FadeIn>

        {recommandations === null ? (
          <SquelettesCartes />
        ) : recommandations.length === 0 ? (
          <FadeIn className="rounded-2xl border border-dashed border-base-300 p-10 text-center">
            <p className="text-base-content/50">Consultez quelques ressources pour recevoir des recommandations personnalisées.</p>
          </FadeIn>
        ) : (
          <motion.div
            initial="initial" animate="animate" variants={conteneurCascade}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {recommandations.map((r) => (
              <ResourceCard key={r.id} ressource={r} onBasculerFavori={gererFavori} />
            ))}
          </motion.div>
        )}
      </section>

      <section>
        <FadeIn delay={0.1} className="flex items-center gap-2 mb-5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
            <TrendingUp size={16} />
          </div>
          <h2 className="text-xl font-semibold">Les plus consultées</h2>
        </FadeIn>

        {populaires === null ? (
          <SquelettesCartes />
        ) : (
          <motion.div
            initial="initial" animate="animate" variants={conteneurCascade}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {populaires.map((r) => (
              <ResourceCard key={r.id} ressource={r} onBasculerFavori={gererFavori} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}