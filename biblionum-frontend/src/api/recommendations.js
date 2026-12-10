import client from "./client";

export const obtenirRecommandations = (limite = 6) =>
  client.get("/recommandations/", { params: { limite } }).then((r) => r.data);