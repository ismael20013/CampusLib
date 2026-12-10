import client from "./client";

export const listerHistoriqueConsultations = () =>
  client.get("/historique/consultations/").then((r) => r.data);

export const listerHistoriqueTelechargements = () =>
  client.get("/historique/telechargements/").then((r) => r.data);

export const listerHistoriqueRecherches = () =>
  client.get("/historique/recherches/").then((r) => r.data);