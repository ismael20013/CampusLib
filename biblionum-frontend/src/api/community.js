import client from "./client";

export const listerCommentaires = (ressource) =>
  client.get("/communaute/commentaires/", { params: { ressource } }).then((r) => r.data);

export const commenter = (donnees) =>
  client.post("/communaute/commentaires/", donnees).then((r) => r.data);

export const listerQuestions = (params) =>
  client.get("/communaute/questions/", { params }).then((r) => r.data);

export const obtenirQuestion = (id) =>
  client.get(`/communaute/questions/${id}/`).then((r) => r.data);

export const poserQuestion = (donnees) =>
  client.post("/communaute/questions/", donnees).then((r) => r.data);

export const repondre = (donnees) =>
  client.post("/communaute/reponses/", donnees).then((r) => r.data);

export const marquerSolution = (id) =>
  client.post(`/communaute/reponses/${id}/marquer_solution/`).then((r) => r.data);

export const voter = (reponse, type_vote) =>
  client.post("/communaute/votes/", { reponse, type_vote }).then((r) => r.data);

export const modifierQuestion = (id, donnees) =>
  client.patch(`/communaute/questions/${id}/`, donnees).then((r) => r.data);

export const supprimerQuestion = (id) => client.delete(`/communaute/questions/${id}/`);

export const modifierReponse = (id, donnees) =>
  client.patch(`/communaute/reponses/${id}/`, donnees).then((r) => r.data);

export const supprimerReponse = (id) => client.delete(`/communaute/reponses/${id}/`);
export const supprimerCommentaire = (id) => client.delete(`/communaute/commentaires/${id}/`);
