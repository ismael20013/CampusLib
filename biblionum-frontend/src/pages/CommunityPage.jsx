import { motion } from "framer-motion";
import { MessagesSquare, Plus, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { listerQuestions, poserQuestion } from "../api/community";
import { FadeIn } from "../components/motion";
import { conteneurCascade, itemCascade } from "../components/motionVariants";

const BLEU = "#325782";

export default function CommunityPage() {
  const [questions, setQuestions] = useState(null);
  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const dialogRef = useRef(null);

  function chargerQuestions() {
    listerQuestions().then((data) => setQuestions(data.results || data));
  }

  useEffect(() => {
    chargerQuestions();
  }, []);

  async function gererEnvoi(e) {
    e.preventDefault();
    setEnvoi(true);
    try {
      await poserQuestion({ titre, contenu });
      setTitre("");
      setContenu("");
      dialogRef.current.close();
      chargerQuestions();
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* En-tête — dégradé bleu, distinct du reste de l'application */}
      <FadeIn
        className="relative overflow-hidden rounded-2xl p-8 text-white"
        style={{ background: `linear-gradient(135deg, ${BLEU} 0%, #1e3a5c 100%)` }}
      >
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 backdrop-blur">
              <MessagesSquare size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Communauté</h1>
              <p className="text-white/70 mt-0.5">Posez vos questions, aidez vos pairs.</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => dialogRef.current.showModal()}
            className="btn bg-white text-[#325782] hover:bg-white/90 border-none rounded-xl font-semibold"
          >
            <Plus size={18} /> Poser une question
          </motion.button>
        </div>

        {questions && questions.length > 0 && (
          <div className="relative z-10 flex items-center gap-1.5 mt-5 text-sm text-white/60">
            <Sparkles size={14} />
            {questions.length} question{questions.length > 1 ? "s" : ""} de la communauté
          </div>
        )}
      </FadeIn>

      {questions === null ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-base-300/60 p-5 h-20 animate-pulse" />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <FadeIn className="rounded-2xl border border-dashed border-base-300 p-12 text-center">
          <p className="text-base-content/50">Aucune question pour l'instant — sois le premier à en poser une.</p>
        </FadeIn>
      ) : (
        <motion.div initial="initial" animate="animate" variants={conteneurCascade} className="space-y-3">
          {questions.map((q) => (
            <motion.div key={q.id} variants={itemCascade}>
              <Link
                to={`/communaute/${q.id}`}
                className="group block rounded-2xl bg-base-100 border border-base-300/60 hover:border-[#325782]/40 hover:shadow-lg transition-all p-5"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0 font-semibold text-white"
                    style={{ backgroundColor: BLEU }}
                  >
                    {q.auteur_nom?.[0] || "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold group-hover:text-[#325782] transition-colors truncate">
                      {q.titre}
                    </h3>
                    <p className="text-xs text-base-content/50 mt-0.5">
                      Par {q.auteur_nom} · {new Date(q.date_creation).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0"
                    style={{ backgroundColor: `${BLEU}1A`, color: BLEU }}
                  >
                    <MessagesSquare size={13} /> {q.nombre_reponses}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box rounded-2xl">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${BLEU}1A` }}>
              <Plus size={16} color={BLEU} />
            </div>
            Poser une question
          </h3>
          <form onSubmit={gererEnvoi} className="space-y-3">
            <input
              className="input input-bordered rounded-xl w-full"
              placeholder="Titre de la question"
              value={titre} onChange={(e) => setTitre(e.target.value)} required
            />
            <textarea
              className="textarea textarea-bordered rounded-xl w-full"
              rows={4} placeholder="Détaillez votre question…"
              value={contenu} onChange={(e) => setContenu(e.target.value)} required
            />
            <div className="modal-action">
              <button type="button" className="btn btn-ghost rounded-xl" onClick={() => dialogRef.current.close()}>
                Annuler
              </button>
              <button
                type="submit" disabled={envoi}
                className="btn border-none text-white rounded-xl"
                style={{ backgroundColor: BLEU }}
              >
                {envoi ? <span className="loading loading-spinner loading-sm" /> : "Publier"}
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop"><button>fermer</button></form>
      </dialog>
    </div>
  );
}