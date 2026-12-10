import { KeyRound } from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmerReinitialisation } from "../api/auth";

export default function ResetPasswordPage() {
  const { uid, token } = useParams();
  const navigate = useNavigate();

  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function gererEnvoi(e) {
    e.preventDefault();
    setErreur("");

    if (motDePasse !== confirmation) {
      setErreur("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setEnvoi(true);
    try {
      await confirmerReinitialisation(uid, token, motDePasse);
      navigate("/connexion", { state: { motDePasseReinitialise: true } });
    } catch {
      setErreur("Ce lien est invalide ou a expiré. Refaites une demande.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex flex-col items-center mb-2">
            <KeyRound className="text-primary mb-2" size={32} />
            <h1 className="text-xl font-bold text-center">Nouveau mot de passe</h1>
          </div>

          <form onSubmit={gererEnvoi} className="space-y-3 mt-2">
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Nouveau mot de passe"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
              autoFocus
            />
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Confirmer le mot de passe"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              required
            />
            {erreur && <div className="alert alert-error text-sm py-2"><span>{erreur}</span></div>}
            <button type="submit" disabled={envoi} className="btn btn-primary w-full">
              {envoi ? <span className="loading loading-spinner loading-sm" /> : "Réinitialiser"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}