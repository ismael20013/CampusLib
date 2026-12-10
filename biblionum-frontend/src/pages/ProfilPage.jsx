import { motion } from "framer-motion";
import { KeyRound, Mail, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { changerMotDePasse, modifierProfil } from "../api/auth";
import { FadeIn } from "../components/motion";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { nettoyerNom } from "../utils/texte";

export default function ProfilPage() {
  const { utilisateur, rafraichirProfil } = useAuth();
  const { afficherToast } = useToast();

  const [form, setForm] = useState({
    first_name: utilisateur.first_name,
    last_name: utilisateur.last_name,
    email: utilisateur.email,
    photo: null,
  });
  const [mdp, setMdp] = useState({ ancien_mot_de_passe: "", nouveau_mot_de_passe: "" });
  const [envoiProfil, setEnvoiProfil] = useState(false);
  const [envoiMdp, setEnvoiMdp] = useState(false);
  const [erreurMdp, setErreurMdp] = useState("");

  async function gererProfil(e) {
    e.preventDefault();
    setEnvoiProfil(true);
    try {
      const donnees = new FormData();
      donnees.append("first_name", form.first_name);
      donnees.append("last_name", form.last_name);
      donnees.append("email", form.email);
      if (form.photo) donnees.append("photo", form.photo);
      await modifierProfil(donnees);
      await rafraichirProfil();
      afficherToast("Profil mis à jour.");
    } finally {
      setEnvoiProfil(false);
    }
  }

  async function gererMotDePasse(e) {
    e.preventDefault();
    setErreurMdp("");
    setEnvoiMdp(true);
    try {
      await changerMotDePasse(mdp);
      setMdp({ ancien_mot_de_passe: "", nouveau_mot_de_passe: "" });
      afficherToast("Mot de passe modifié.");
    } catch {
      setErreurMdp("Mot de passe actuel incorrect, ou nouveau mot de passe trop faible.");
    } finally {
      setEnvoiMdp(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <FadeIn className="flex items-center gap-5 rounded-2xl bg-gradient-to-br from-primary to-teal-900 p-7 text-white">
        <div className="avatar placeholder">
          {utilisateur.photo ? (
            <div className="w-16 rounded-2xl ring-2 ring-white/30">
              <img src={utilisateur.photo} alt="Photo de profil" />
            </div>
          ) : (
            <div className="bg-white/15 rounded-2xl w-16 ring-2 ring-white/20">
              <span className="text-2xl font-bold">{utilisateur.first_name?.[0] || utilisateur.username[0]}</span>
            </div>
          )}
        </div>
        <div>
          <h1 className="text-xl font-bold">{utilisateur.first_name} {utilisateur.last_name}</h1>
          <p className="text-white/60 text-sm mt-0.5 font-mono">{utilisateur.matricule} · {utilisateur.role}</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.1} className="rounded-2xl bg-base-100 border border-base-300/60 shadow-sm">
        <form onSubmit={gererProfil} className="p-7 space-y-4">
          <h2 className="font-semibold flex items-center gap-2 mb-1">
            <UserIcon size={16} className="text-primary" /> Informations personnelles
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <input className="input input-bordered rounded-xl" value={form.first_name}
              onChange={(e) => setForm((f) => ({ ...f, first_name: nettoyerNom(e.target.value) }))} required />
            <input className="input input-bordered rounded-xl" value={form.last_name}
              onChange={(e) => setForm((f) => ({ ...f, last_name: nettoyerNom(e.target.value) }))} required />
          </div>

          <div>
            <label className="text-xs font-medium text-base-content/50 mb-1.5 block">Photo de profil</label>
            <input type="file" accept="image/*" className="file-input file-input-bordered rounded-xl w-full file-input-sm"
              onChange={(e) => setForm((f) => ({ ...f, photo: e.target.files[0] }))} />
          </div>

          <label className="input input-bordered rounded-xl flex items-center gap-2">
            <Mail size={15} className="text-base-content/30" />
            <input type="email" className="grow" value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
          </label>

          <motion.button
            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={envoiProfil}
            className="btn btn-primary rounded-xl self-end"
          >
            {envoiProfil ? <span className="loading loading-spinner loading-sm" /> : "Enregistrer"}
          </motion.button>
        </form>
      </FadeIn>

      <FadeIn delay={0.15} className="rounded-2xl bg-base-100 border border-base-300/60 shadow-sm">
        <form onSubmit={gererMotDePasse} className="p-7 space-y-4">
          <h2 className="font-semibold flex items-center gap-2 mb-1">
            <KeyRound size={16} className="text-primary" /> Changer le mot de passe
          </h2>

          <input type="password" className="input input-bordered rounded-xl w-full" placeholder="Mot de passe actuel"
            value={mdp.ancien_mot_de_passe} onChange={(e) => setMdp((m) => ({ ...m, ancien_mot_de_passe: e.target.value }))} required />

          <input type="password" className="input input-bordered rounded-xl w-full" placeholder="Nouveau mot de passe"
            value={mdp.nouveau_mot_de_passe} onChange={(e) => setMdp((m) => ({ ...m, nouveau_mot_de_passe: e.target.value }))} required />

          {erreurMdp && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="alert alert-error rounded-xl text-sm py-2">
              <span>{erreurMdp}</span>
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={envoiMdp}
            className="btn btn-primary rounded-xl self-end"
          >
            {envoiMdp ? <span className="loading loading-spinner loading-sm" /> : "Changer le mot de passe"}
          </motion.button>
        </form>
      </FadeIn>
    </div>
  );
}