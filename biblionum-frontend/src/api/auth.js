import client from "./client";

export async function inscrire(donnees) {
  const { data } = await client.post("/comptes/inscription/", donnees);
  return data;
}

export async function connecter(username, password) {
  const { data } = await client.post("/comptes/connexion/", { username, password });
  localStorage.setItem("biblionum_access", data.access);
  localStorage.setItem("biblionum_refresh", data.refresh);
  return data;
}

export function deconnecter() {
  localStorage.removeItem("biblionum_access");
  localStorage.removeItem("biblionum_refresh");
}

export async function recupererProfil() {
  const { data } = await client.get("/comptes/profil/");
  return data;
}

export async function modifierProfil(donnees) {
  const { data } = await client.patch("/comptes/profil/", donnees);
  return data;
}

export const changerMotDePasse = (donnees) =>
  client.post("/comptes/mot-de-passe/changer/", donnees).then((r) => r.data);

export const demanderReinitialisation = (email) =>
  client.post("/comptes/mot-de-passe/demander-reinitialisation/", {
    email,
    frontend_url: window.location.origin,
  }).then((r) => r.data);

export const confirmerReinitialisation = (uid, token, nouveau_mot_de_passe) =>
  client.post("/comptes/mot-de-passe/confirmer-reinitialisation/", {
    uid, token, nouveau_mot_de_passe,
  }).then((r) => r.data);