import { motion } from "framer-motion";
import { Download, Eye, FileText, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { itemCascade } from "./motionVariants";

const STATUT_STYLE = {
  en_attente: { badge: "badge-warning", barre: "bg-warning" },
  approuvee: { badge: "badge-success", barre: "bg-success" },
  rejetee: { badge: "badge-error", barre: "bg-error" },
};
const STATUT_LABEL = { en_attente: "En attente", approuvee: "Validée", rejetee: "Rejetée" };

export default function ResourceCard({ ressource, onBasculerFavori }) {
  const style = STATUT_STYLE[ressource.statut] || STATUT_STYLE.approuvee;

  return (
    <motion.div
      variants={itemCascade}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl bg-base-100 border border-base-300/60 shadow-sm hover:shadow-xl hover:border-primary/30 transition-shadow"
    >
      {/* Barre d'accent colorée en haut — remplace le badge comme seul repère visuel de statut */}
      <div className={`h-1 w-full ${style.barre}`} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
            <FileText size={18} />
          </div>
          <span className={`badge badge-sm ${style.badge}`}>{STATUT_LABEL[ressource.statut]}</span>
        </div>

        <Link to={`/ressources/${ressource.id}`} className="font-semibold text-base leading-snug hover:text-primary transition-colors line-clamp-2 block">
          {ressource.titre}
        </Link>
        <p className="text-xs text-base-content/50 mt-1 font-medium">
          {ressource.matiere_nom} · {ressource.filiere_nom}
        </p>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-base-300/60">
          <span className="text-xs text-base-content/40">{ressource.categorie_nom}</span>
          <div className="flex items-center gap-3 text-base-content/50">
            <span className="flex items-center gap-1 text-xs"><Eye size={13} /> {ressource.nombre_consultations ?? 0}</span>
            <span className="flex items-center gap-1 text-xs"><Download size={13} /> {ressource.nombre_telechargements ?? 0}</span>
            {onBasculerFavori && (
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onBasculerFavori(ressource.id)}
                className="hover:text-error transition-colors"
              >
                <Heart size={15} />
              </motion.button>
            )}
          </div>
        </div>

        <Link
          to={`/ressources/${ressource.id}`}
          className="btn btn-primary btn-sm w-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Voir les détails
        </Link>
      </div>
    </motion.div>
  );
}