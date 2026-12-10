import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, AtSign, Hash, Lock, Mail, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as authApi from "../api/auth";
import { listerFilieres, listerNiveaux } from "../api/catalog";
import AuthLayout from "../components/AuthLayout";
import ChampAuth from "../components/ChampAuth";
import { itemCascade } from "../components/motionVariants";
import { nettoyerNom } from "../utils/texte";

// `custom` reçoit la direction (+1 vers l'avant, -1 vers l'arrière) :
// l'étape entrante arrive du côté d'où l'on vient, la sortante part de l'autre.
const variantsEtape = {
  initial: (dir) => ({ opacity: 0, x: 40 * dir }),
  animate: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut", staggerChildren: 0.06 } },
  exit: (dir) => ({ opacity: 0, x: -40 * dir, transition: { duration: 0.18 } }),
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [etape, setEtape] = useState(1);
  const [direction, setDirection] = useState(1);
  const [filieres, setFilieres] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const [erreur, setErreur] = useState("");
  const [tentative, setTentative] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const [form, setForm] = useState({
    username: "", password: "", first_name: "", last_name: "",
    email: "", matricule: "", role: "etudiant", filiere: "", niveau: "",
  });

  useEffect(() => {
    listerFilieres().then((d) => setFilieres(d.results || d));
    listerNiveaux().then((d) => setNiveaux(d.results || d));
  }, []);

  function majChamp(champ, valeur) {
    setForm((f) => ({ ...f, [champ]: valeur }));
  }

  function suivant(e) {
    e.preventDefault();
    setDirection(1);
    setEtape(2);
  }

  function retour() {
    setDirection(-1);
    setEtape(1);
  }

  async function gererEnvoi(e) {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      await authApi.inscrire({ ...form, filiere: form.filiere || null, niveau: form.niveau || null });
      navigate("/connexion", { state: { inscrit: true } });
    } catch (err) {
      const donnees = err.response?.data;
      setErreur(
        donnees
          ? Object.entries(donnees).map(([champ, msgs]) => `${champ} : ${[].concat(msgs).join(" ")}`).join(" — ")
          : "Une erreur est survenue lors de l'inscription."
      );
      setTentative((t) => t + 1);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <AuthLayout large titre="Créer votre compte" sousTitre="Étudiant ou enseignant de l'IAI Cameroun">
      {/* Progression */}
      <div className="mb-7">
        <div className="flex justify-between text-xs font-medium mb-2">
          <span className={etape === 1 ? "text-primary" : "text-base-content/40"}>1. Identité</span>
          <span className={etape === 2 ? "text-primary" : "text-base-content/40"}>2. Compte et parcours</span>
        </div>
        <div className="h-1.5 rounded-full bg-base-300/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
            animate={{ width: etape === 1 ? "50%" : "100%" }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        {etape === 1 ? (
          <motion.form
            key="etape1" custom={direction} variants={variantsEtape}
            initial="initial" animate="animate" exit="exit"
            onSubmit={suivant} className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <motion.div variants={itemCascade}>
                <ChampAuth
                  icone={User} placeholder="Prénom" value={form.first_name}
                  onChange={(e) => majChamp("first_name", nettoyerNom(e.target.value))} required autoFocus
                />
              </motion.div>
              <motion.div variants={itemCascade}>
                <ChampAuth
                  icone={User} placeholder="Nom" value={form.last_name}
                  onChange={(e) => majChamp("last_name", nettoyerNom(e.target.value))} required
                />
              </motion.div>
            </div>

            <motion.div variants={itemCascade}>
              <ChampAuth
                icone={Mail} type="email" placeholder="Adresse e-mail" value={form.email}
                onChange={(e) => majChamp("email", e.target.value)} required
              />
            </motion.div>

            <motion.div variants={itemCascade}>
              <ChampAuth
                icone={Hash} placeholder="Matricule" value={form.matricule}
                onChange={(e) => majChamp("matricule", e.target.value)}
                maxLength={8} pattern="[A-Za-z0-9]{8}" title="8 caractères alphanumériques" required
              />
              <p className="text-xs text-base-content/40 mt-1.5 ml-2">8 caractères, lettres et chiffres</p>
            </motion.div>

            <motion.div variants={itemCascade}>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                type="submit" className="group btn btn-primary w-full rounded-2xl h-12 text-base"
              >
                Continuer
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </motion.form>
        ) : (
          <motion.form
            key="etape2" custom={direction} variants={variantsEtape}
            initial="initial" animate="animate" exit="exit"
            onSubmit={gererEnvoi} className="space-y-4"
          >
            <motion.div variants={itemCascade}>
              <ChampAuth
                icone={AtSign} placeholder="Nom d'utilisateur" autoComplete="username" value={form.username}
                onChange={(e) => majChamp("username", e.target.value)} required autoFocus
              />
            </motion.div>

            <motion.div variants={itemCascade}>
              <ChampAuth
                icone={Lock} type="password" placeholder="Mot de passe" autoComplete="new-password" value={form.password}
                onChange={(e) => majChamp("password", e.target.value)} required
              />
              <p className="text-xs text-base-content/40 mt-1.5 ml-2">8 caractères minimum, pas uniquement des chiffres</p>
            </motion.div>

            <motion.div variants={itemCascade} className="grid grid-cols-3 gap-2">
            {/*<select className="select select-bordered rounded-2xl h-12" value={form.role}
                onChange={(e) => majChamp("role", e.target.value)}>
                <option value="etudiant">Étudiant</option>
                <option value="enseignant">Enseignant</option>
              </select>*/}
              <select className="select select-bordered rounded-2xl h-12" value={form.filiere}
                onChange={(e) => majChamp("filiere", e.target.value)} required>
                <option value="">Filière</option>
                {filieres.map((f) => <option key={f.id} value={f.id}>{f.code}</option>)}
              </select>
              <select className="select select-bordered rounded-2xl h-12" value={form.niveau}
                onChange={(e) => majChamp("niveau", e.target.value)} required>
                <option value="">Niveau</option>
                {niveaux.map((n) => <option key={n.id} value={n.id}>{n.libelle}</option>)}
              </select>
            </motion.div>

            <AnimatePresence>
              {erreur && (
                <motion.div
                  key={tentative}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto", x: [0, -8, 8, -6, 6, 0] }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="alert alert-error rounded-2xl text-xs py-2.5"
                >
                  <span>{erreur}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div variants={itemCascade} className="flex gap-3">
              <button type="button" onClick={retour} className="btn btn-ghost rounded-2xl h-12">
                <ArrowLeft size={18} /> Retour
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                type="submit" disabled={envoi} className="btn btn-primary flex-1 rounded-2xl h-12 text-base"
              >
                {envoi ? <span className="loading loading-spinner loading-sm" /> : "Créer mon compte"}
              </motion.button>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>

      <p className="text-center text-sm text-base-content/50 mt-7">
        Déjà inscrit ?{" "}
        <Link to="/connexion" className="text-primary font-semibold hover:underline">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}