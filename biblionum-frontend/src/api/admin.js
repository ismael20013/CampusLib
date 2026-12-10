import client from "./client";

export const obtenirStatistiques = () =>
  client.get("/administration/statistiques/").then((r) => r.data);

export const listerUtilisateurs = (params) =>
  client.get("/comptes/administration/utilisateurs/", { params }).then((r) => r.data);

export const modifierUtilisateur = (id, donnees) =>
  client.patch(`/comptes/administration/utilisateurs/${id}/`, donnees).then((r) => r.data);
export const supprimerUtilisateur = (id) => client.delete(`/comptes/administration/utilisateurs/${id}/`);

export const creerFiliere = (donnees) => client.post("/catalogue/filieres/", donnees).then((r) => r.data);
export const supprimerFiliere = (id) => client.delete(`/catalogue/filieres/${id}/`);

export const creerNiveau = (donnees) => client.post("/catalogue/niveaux/", donnees).then((r) => r.data);
export const supprimerNiveau = (id) => client.delete(`/catalogue/niveaux/${id}/`);

export const creerMatiere = (donnees) => client.post("/catalogue/matieres/", donnees).then((r) => r.data);
export const supprimerMatiere = (id) => client.delete(`/catalogue/matieres/${id}/`);

export const creerCategorie = (donnees) => client.post("/catalogue/categories/", donnees).then((r) => r.data);
export const supprimerCategorie = (id) => client.delete(`/catalogue/categories/${id}/`);
export const creerUtilisateur = (donnees) =>
  client.post("/comptes/administration/utilisateurs/", donnees).then((r) => r.data);