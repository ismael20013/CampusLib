import { ArrowBigDown, ArrowBigUp, CheckCircle2, MessageSquare, Pencil, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  marquerSolution, modifierQuestion, modifierReponse, obtenirQuestion,
  repondre, supprimerQuestion, supprimerReponse, voter,
} from "../api/community";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { FadeIn } from "../components/motion";
import { conteneurCascade, itemCascade } from "../components/motionVariants";

const BLEU = "#325782";

export default function QuestionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { utilisateur, estAdministrateur } = useAuth();
  const { afficherToast } = useToast();

  const [question, setQuestion] = useState(null);
  const [nouvelleReponse, setNouvelleReponse] = useState("");
  const [envoi, setEnvoi] = useState(false);

  const [editionQuestion, setEditionQuestion] = useState(false);
  const [titreEdition, setTitreEdition] = useState("");
  const [contenuEdition, setContenuEdition] = useState("");

  const [reponseEnEdition, setReponseEnEdition] = useState(null);
  const [texteReponseEdition, setTexteReponseEdition] = useState("");

  function charger() {
    obtenirQuestion(id).then(setQuestion);
  }

  useEffect(() => {
    charger();
  }, [id]);

  async function gererReponse(e) {
    e.preventDefault();
    if (!nouvelleReponse.trim()) return;
    setEnvoi(true);
    try {
      await repondre({ question: id, contenu: nouvelleReponse });
      setNouvelleReponse("");
      charger();
    } finally {
      setEnvoi(false);
    }
  }

  async function gererVote(reponseId, typeVote) {
    await voter(reponseId, typeVote);
    charger();
  }

  async function gererSolution(reponseId) {
    await marquerSolution(reponseId);
    afficherToast("Réponse marquée comme solution.");
    charger();
  }

  function demarrerEditionQuestion() {
    setTitreEdition(question.titre);
    setContenuEdition(question.contenu);
    setEditionQuestion(true);
  }

  async function enregistrerQuestion() {
    await modifierQuestion(id, { titre: titreEdition, contenu: contenuEdition });
    setEditionQuestion(false);
    afficherToast("Question modifiée.");
    charger();
  }

  async function supprimerLaQuestion() {
    if (!window.confirm("Supprimer définitivement cette question et toutes ses réponses ?")) return;
    await supprimerQuestion(id);
    afficherToast("Question supprimée.");
    navigate("/communaute");
  }

  function demarrerEditionReponse(reponse) {
    setReponseEnEdition(reponse.id);
    setTexteReponseEdition(reponse.contenu);
  }

  async function enregistrerReponse(reponseId) {
    await modifierReponse(reponseId, { contenu: texteReponseEdition });
    setReponseEnEdition(null);
    afficherToast("Réponse modifiée.");
    charger();
  }

  async function supprimerLaReponse(reponseId) {
    if (!window.confirm("Supprimer définitivement cette réponse ?")) return;
    await supprimerReponse(reponseId);
    afficherToast("Réponse supprimée.");
    charger();
  }

  if (!question) {
    return <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg text-primary" /></div>;
  }

  const estAuteurQuestion = question.auteur === utilisateur?.id;
  const peutGererQuestion = estAuteurQuestion || estAdministrateur;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <FadeIn
        className="relative overflow-hidden rounded-2xl p-7 text-white"
        style={{ background: `linear-gradient(135deg, ${BLEU} 0%, #1e3a5c 100%)` }}
      >
        {editionQuestion ? (
          <div className="space-y-3">
            <input className="input input-bordered rounded-xl w-full font-bold text-lg text-base-content"
              value={titreEdition} onChange={(e) => setTitreEdition(e.target.value)} />
            <textarea className="textarea textarea-bordered rounded-xl w-full text-base-content" rows={3}
              value={contenuEdition} onChange={(e) => setContenuEdition(e.target.value)} />
            <div className="flex gap-2">
              <button onClick={enregistrerQuestion} className="btn btn-sm bg-white text-[#325782] border-none rounded-xl">Enregistrer</button>
              <button onClick={() => setEditionQuestion(false)} className="btn btn-sm btn-ghost text-white rounded-xl">Annuler</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between relative z-10">
              <h1 className="text-xl font-bold">{question.titre}</h1>
              {peutGererQuestion && (
                <div className="flex gap-1 shrink-0">
                  <button onClick={demarrerEditionQuestion} className="btn btn-ghost btn-xs btn-square text-white/80 hover:text-white">
                    <Pencil size={14} />
                  </button>
                  <button onClick={supprimerLaQuestion} className="btn btn-ghost btn-xs btn-square text-white/80 hover:text-error">
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
            <p className="text-white/60 text-sm mb-3 relative z-10">
              Par {question.auteur_nom} · {new Date(question.date_creation).toLocaleDateString("fr-FR")}
            </p>
            <p className="text-white/85 relative z-10">{question.contenu}</p>
          </>
        )}
      </FadeIn>

      <div>
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
          <MessageSquare size={20} /> {question.reponses.length} réponse(s)
        </h2>

        <motion.div initial="initial" animate="animate" variants={conteneurCascade} className="space-y-3">
          {question.reponses.map((r) => {
            const peutGererReponse = r.auteur === utilisateur?.id || estAdministrateur;
            const enEdition = reponseEnEdition === r.id;

            return (
              <motion.div
                key={r.id}
                variants={itemCascade}
                className={`rounded-2xl bg-base-100 border p-5 ${r.est_solution ? "border-success/40 bg-success/5" : "border-base-300/60"}`}
              >
                <div className="flex gap-4">
                  <div className="flex flex-col items-center gap-0.5 shrink-0">
                    <motion.button whileTap={{ scale: 0.85 }} onClick={() => gererVote(r.id, "up")} className="btn btn-ghost btn-xs btn-square">
                      <ArrowBigUp size={18} />
                    </motion.button>
                    <span className="font-mono text-sm font-bold">{r.score}</span>
                    <motion.button whileTap={{ scale: 0.85 }} onClick={() => gererVote(r.id, "down")} className="btn btn-ghost btn-xs btn-square">
                      <ArrowBigDown size={18} />
                    </motion.button>
                  </div>

                  <div className="flex-1 min-w-0">
                    {r.est_solution && (
                      <span className="badge badge-success gap-1 mb-2 rounded-lg">
                        <CheckCircle2 size={13} /> Solution retenue
                      </span>
                    )}

                    {enEdition ? (
                      <div className="space-y-2">
                        <textarea className="textarea textarea-bordered w-full" rows={2}
                          value={texteReponseEdition} onChange={(e) => setTexteReponseEdition(e.target.value)} />
                        <div className="flex gap-2">
                          <button onClick={() => enregistrerReponse(r.id)} className="btn btn-primary btn-xs">Enregistrer</button>
                          <button onClick={() => setReponseEnEdition(null)} className="btn btn-ghost btn-xs">Annuler</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm">{r.contenu}</p>
                        <p className="text-xs text-base-content/60 mt-2">
                          Par {r.auteur_nom} · {new Date(r.date_creation).toLocaleDateString("fr-FR")}
                        </p>
                      </>
                    )}
                  </div>

                  {!enEdition && (
                    <div className="flex flex-col gap-1 shrink-0">
                      {estAuteurQuestion && !r.est_solution && (
                        <button onClick={() => gererSolution(r.id)} className="btn btn-ghost btn-xs btn-square" title="Marquer comme solution">
                          <CheckCircle2 size={16} />
                        </button>
                      )}
                      {peutGererReponse && (
                        <>
                          <button onClick={() => demarrerEditionReponse(r)} className="btn btn-ghost btn-xs btn-square">
                            <Pencil size={14} />
                          </button>
                          <button onClick={() => supprimerLaReponse(r.id)} className="btn btn-ghost btn-xs btn-square text-error">
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <form onSubmit={gererReponse} className="card bg-base-100 border border-base-300 rounded-2xl">
        <div className="card-body">
          <label className="label"><span className="label-text font-medium">Votre réponse</span></label>
          <textarea className="textarea textarea-bordered rounded-xl w-full" rows={3}
            value={nouvelleReponse} onChange={(e) => setNouvelleReponse(e.target.value)} />
          <button type="submit" disabled={envoi} className="btn btn-primary self-end mt-2 rounded-xl">
            {envoi ? <span className="loading loading-spinner loading-sm" /> : "Répondre"}
          </button>
        </div>
      </form>
    </div>
  );
}