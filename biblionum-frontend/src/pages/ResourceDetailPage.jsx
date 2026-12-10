import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Heart, MessageCircle, Pencil, Send, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { commenter, listerCommentaires, supprimerCommentaire } from "../api/community";
import {
  basculerFavori,
  consulterRessource,
  supprimerRessource,
  telechargerRessource,
} from "../api/resources";

import { FadeIn } from "../components/motion";
import { conteneurCascade, itemCascade } from "../components/motionVariants";
//import {itemCascade } from "../components/motion";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const STATUT_STYLE = {
  en_attente: { badge: "badge-warning", barre: "bg-warning" },
  approuvee: { badge: "badge-success", barre: "bg-success" },
  rejetee: { badge: "badge-error", barre: "bg-error" },
};
const STATUT_LABEL = { en_attente: "En attente", approuvee: "Validée", rejetee: "Rejetée" };

function SquelettePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-pulse">
      <div className="rounded-2xl border border-base-300/60 p-6 space-y-4">
        <div className="h-2 w-24 bg-base-300 rounded-full" />
        <div className="h-7 bg-base-300 rounded w-2/3" />
        <div className="h-3 bg-base-300 rounded w-1/3" />
        <div className="h-20 bg-base-300 rounded" />
      </div>
    </div>
  );
}

export default function ResourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { afficherToast } = useToast();
  const { utilisateur, estAdministrateur } = useAuth();

  const [ressource, setRessource] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [nouveauCommentaire, setNouveauCommentaire] = useState("");
  const [estFavori, setEstFavori] = useState(false);
  const [telechargement, setTelechargement] = useState(false);

  const estProprietaire = ressource && ressource.auteur === utilisateur?.id;

  useEffect(() => {
    consulterRessource(id).then(setRessource);
    listerCommentaires(id).then((data) => setCommentaires(data.results || data));
  }, [id]);

  async function gererFavori() {
    const { favori } = await basculerFavori(id);
    setEstFavori(favori);
  }

  async function gererTelechargement() {
    if (!ressource) return;
    setTelechargement(true);
    try {
      const blob = await telechargerRessource(id);
      const url = window.URL.createObjectURL(blob);
      const lien = document.createElement("a");
      lien.href = url;
      lien.download = ressource.titre;
      lien.click();
      window.URL.revokeObjectURL(url);
    } finally {
      setTelechargement(false);
    }
  }

  async function gererCommentaire(e) {
    e.preventDefault();
    if (!nouveauCommentaire.trim()) return;
    const cree = await commenter({ ressource: id, contenu: nouveauCommentaire });
    setCommentaires((c) => [cree, ...c]);
    setNouveauCommentaire("");
  }

  async function gererSuppression() {
    if (!window.confirm("Supprimer définitivement cette ressource ?")) return;
    await supprimerRessource(id);
    afficherToast("Ressource supprimée.");
    navigate("/ressources");
  }

  if (!ressource) return <SquelettePage />;

  const style = STATUT_STYLE[ressource.statut] || STATUT_STYLE.approuvee;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <FadeIn className="rounded-2xl bg-base-100 border border-base-300/60 shadow-sm overflow-hidden">
        <div className={`h-1.5 w-full ${style.barre}`} />

        <div className="p-7">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
              <FileText size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`badge badge-sm ${style.badge}`}>{STATUT_LABEL[ressource.statut]}</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight">{ressource.titre}</h1>
              <p className="text-sm text-base-content/50 mt-1.5">
                {ressource.matiere_detail?.nom} · {ressource.filiere_detail?.code} · {ressource.niveau_detail?.libelle}
                {" · déposé par "}{ressource.auteur_nom}
              </p>
            </div>
          </div>

          {ressource.description && (
            <p className="mt-5 text-base-content/70 leading-relaxed">{ressource.description}</p>
          )}

          <AnimatePresence>
            {ressource.statut === "rejetee" && ressource.motif_rejet && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="alert alert-error mt-5 rounded-xl"
              >
                <div>
                  <p className="font-medium text-sm">Ressource rejetée</p>
                  <p className="text-sm opacity-90">{ressource.motif_rejet}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {ressource.mots_cles_detail?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {ressource.mots_cles_detail.map((m) => (
                <span key={m.id} className="badge badge-ghost badge-sm">{m.libelle}</span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mt-6">
            <motion.a
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              href={ressource.fichier} target="_blank" rel="noreferrer"
              className="btn btn-primary btn-sm rounded-lg"
            >
              Ouvrir le document
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={gererTelechargement} disabled={telechargement}
              className="btn btn-outline btn-sm rounded-lg"
            >
              {telechargement ? <span className="loading loading-spinner loading-xs" /> : <Download size={15} />}
              Télécharger
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={gererFavori}
              className={`btn btn-outline btn-sm rounded-lg ${estFavori ? "btn-error" : ""}`}
            >
              <motion.span animate={estFavori ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.3 }}>
                <Heart size={15} fill={estFavori ? "currentColor" : "none"} />
              </motion.span>
              {estFavori ? "Retiré des favoris" : "Ajouter aux favoris"}
            </motion.button>
          </div>

          <AnimatePresence>
            {(estProprietaire || estAdministrateur) && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex gap-2 mt-4 pt-4 border-t border-base-300/60"
              >
                <Link to={`/ressources/${id}/modifier`} className="btn btn-ghost btn-xs rounded-lg">
                  <Pencil size={13} /> Modifier
                </Link>
                <button onClick={gererSuppression} className="btn btn-ghost btn-xs rounded-lg text-error">
                  <Trash2 size={13} /> Supprimer
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </FadeIn>

      <FadeIn delay={0.1} className="rounded-2xl bg-base-100 border border-base-300/60 shadow-sm p-7">
        <h2 className="flex items-center gap-2 text-base font-semibold mb-5">
          <MessageCircle size={18} className="text-primary" />
          Commentaires
          <span className="text-base-content/40 font-normal">({commentaires.length})</span>
        </h2>

        <form onSubmit={gererCommentaire} className="flex gap-2 mb-6">
          <input
            className="input input-bordered rounded-xl flex-1"
            placeholder="Écrire un commentaire…"
            value={nouveauCommentaire}
            onChange={(e) => setNouveauCommentaire(e.target.value)}
          />
          <motion.button whileTap={{ scale: 0.9 }} type="submit" className="btn btn-primary btn-square rounded-xl">
            <Send size={16} />
          </motion.button>
        </form>

        {commentaires.length === 0 ? (
          <p className="text-sm text-base-content/40 text-center py-6">Aucun commentaire pour l'instant.</p>
        ) : (
          <motion.div initial="initial" animate="animate" variants={conteneurCascade} className="space-y-4">
            {commentaires.map((c) => {
              const peutModerer = c.auteur === utilisateur?.id || estAdministrateur;
              return (
                <motion.div key={c.id} variants={itemCascade} className="flex gap-3 items-start group">
                  <div className="avatar placeholder shrink-0">
                    <div className="bg-primary/10 text-primary rounded-full w-9">
                      <span className="text-xs font-semibold">{c.auteur_nom?.[0] || "?"}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{c.auteur_nom}</p>
                    <p className="text-sm text-base-content/70 mt-0.5">{c.contenu}</p>
                  </div>
                  {peutModerer && (
                    <button
                      onClick={async () => {
                        if (!window.confirm("Supprimer ce commentaire ?")) return;
                        await supprimerCommentaire(c.id);
                        setCommentaires((liste) => liste.filter((x) => x.id !== c.id));
                      }}
                      className="opacity-0 group-hover:opacity-100 btn btn-ghost btn-xs btn-square text-error transition-opacity"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </FadeIn>
    </div>
  );
}