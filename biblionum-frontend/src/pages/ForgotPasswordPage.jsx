import { KeyRound } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { demanderReinitialisation } from "../api/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  async function gererEnvoi(e) {
    e.preventDefault();
    setEnvoi(true);
    try {
      await demanderReinitialisation(email);
    } finally {
      // Toujours afficher le même message, succès ou non — c'est volontaire,
      // pas un bug : le backend ne révèle jamais si un e-mail existe (sécurité).
      setEnvoye(true);
      setEnvoi(false);
    }
  }

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex flex-col items-center mb-2">
            <KeyRound className="text-primary mb-2" size={32} />
            <h1 className="text-xl font-bold text-center">Mot de passe oublié</h1>
          </div>

          {envoye ? (
            <div className="alert alert-success text-sm mt-2">
              <span>Si ce compte existe, un e-mail vient d'être envoyé avec les instructions.</span>
            </div>
          ) : (
            <form onSubmit={gererEnvoi} className="space-y-3 mt-2">
              <p className="text-sm text-base-content/60">
                Indiquez votre e-mail : un lien de réinitialisation vous sera envoyé.
              </p>
              <input
                type="email"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
              <button type="submit" disabled={envoi} className="btn btn-primary w-full">
                {envoi ? <span className="loading loading-spinner loading-sm" /> : "Envoyer le lien"}
              </button>
            </form>
          )}

          <Link to="/connexion" className="text-xs text-primary hover:underline mt-3 text-center">
            ← Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
}