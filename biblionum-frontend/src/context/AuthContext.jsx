import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const access = localStorage.getItem("biblionum_access");
    if (!access) {
      setChargement(false);
      return;
    }
    authApi
      .recupererProfil()
      .then(setUtilisateur)
      .catch(() => authApi.deconnecter())
      .finally(() => setChargement(false));
  }, []);

  async function connecter(username, password) {
    await authApi.connecter(username, password);
    const profil = await authApi.recupererProfil();
    setUtilisateur(profil);
  }

  function deconnecter() {
    authApi.deconnecter();
    setUtilisateur(null);
  }

  const valeur = {
  utilisateur,
  chargement,
  estConnecte: !!utilisateur,
  estAdministrateur: utilisateur?.role === "administrateur",
  estEnseignant: utilisateur?.role === "enseignant",
  estEtudiant: utilisateur?.role === "etudiant",
  connecter,
  deconnecter,
  rafraichirProfil,
};


async function rafraichirProfil() {
  const profil = await authApi.recupererProfil();
   setUtilisateur(profil);
  return profil;
}

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>;
}


export function useAuth() {

    const contexte = useContext(AuthContext);
  if (!contexte) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un <AuthProvider>");
  }
  return contexte;
 
}

