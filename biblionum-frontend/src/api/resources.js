import client from "./client";

export const listerRessources = (params) =>
  client.get("/ressources/", { params }).then((r) => r.data);

export const obtenirRessource = (id) =>
  client.get(`/ressources/${id}/`).then((r) => r.data);

export const consulterRessource = (id) =>
  client.get(`/ressources/${id}/consulter/`).then((r) => r.data);

export const telechargerRessource = (id) =>
  client.get(`/ressources/${id}/telecharger/`, { responseType: "blob" }).then((r) => r.data);

export const basculerFavori = (id) =>
  client.post(`/ressources/${id}/basculer_favori/`).then((r) => r.data);

export const deposerRessource = (formData) =>
  client
    .post("/ressources/", formData, { headers: { "Content-Type": "multipart/form-data" } })
    .then((r) => r.data);
    
    export const modifierRessource = (id, formData) =>
  client
    .patch(`/ressources/${id}/`, formData, { headers: { "Content-Type": "multipart/form-data" } })
    .then((r) => r.data);

export const supprimerRessource = (id) => client.delete(`/ressources/${id}/`);
export const validerRessource = (id, approuver, motif_rejet = "") =>
  client.post(`/ressources/${id}/valider/`, { approuver, motif_rejet }).then((r) => r.data);
export const listerMesFavoris = (params) =>
  client.get("/ressources/mes_favoris/", { params }).then((r) => r.data);