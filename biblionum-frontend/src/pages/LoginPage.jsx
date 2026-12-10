import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock, User } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import ChampAuth from "../components/ChampAuth";
import { conteneurFormulaire, itemCascade } from "../components/motionVariants";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { connecter } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const [tentative, setTentative] = useState(0);
  const [envoi, setEnvoi] = useState(false);

  const messageSucces = location.state?.motDePasseReinitialise
    ? "Mot de passe réinitialisé : vous pouvez vous connecter."
    : location.state?.inscrit
      ? "Compte créé avec succès : connectez-vous."
      : null;

  async function gererEnvoi(e) {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      await connecter(username, password);
      navigate(location.state?.from?.pathname || "/accueil", { replace: true });
    } catch {
      setErreur("Nom d'utilisateur ou mot de passe incorrect.");
      setTentative((t) => t + 1);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <AuthLayout titre="Bon retour parmi nous" sousTitre="Connectez-vous pour accéder à vos ressources">
      {messageSucces && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="alert alert-success rounded-2xl text-sm py-2.5 mb-5"
        >
          <CheckCircle2 size={16} />
          <span>{messageSucces}</span>
        </motion.div>
      )}

      <motion.form
        onSubmit={gererEnvoi}
        variants={conteneurFormulaire}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        <motion.div variants={itemCascade}>
          <ChampAuth
            icone={User} placeholder="Nom d'utilisateur" autoComplete="username"
            value={username} onChange={(e) => setUsername(e.target.value)} required autoFocus
          />
        </motion.div>

        <motion.div variants={itemCascade}>
          <ChampAuth
            icone={Lock} type="password" placeholder="Mot de passe" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} required
          />
        </motion.div>

        <motion.div variants={itemCascade} className="flex justify-end -mt-1">
          <Link to="/mot-de-passe-oublie" className="text-sm text-base-content/40 hover:text-primary transition-colors">
            Mot de passe oublié ?
          </Link>
        </motion.div>

        <AnimatePresence>
          {erreur && (
            <motion.div
              key={tentative}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto", x: [0, -8, 8, -6, 6, 0] }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="alert alert-error rounded-2xl text-sm py-2.5"
            >
              <span>{erreur}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={itemCascade}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={envoi}
            className="group btn btn-primary w-full rounded-2xl h-12 text-base"
          >
            {envoi ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <>
                Se connecter
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.form>

      <p className="text-center text-sm text-base-content/50 mt-7">
        Pas encore de compte ?{" "}
        <Link to="/inscription" className="text-primary font-semibold hover:underline">
          Créer un compte
        </Link>
      </p>
    </AuthLayout>
  );
}