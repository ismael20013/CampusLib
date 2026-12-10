import client from "./client";

export const listerFilieres = () => client.get("/catalogue/filieres/").then((r) => r.data);
export const listerNiveaux = () => client.get("/catalogue/niveaux/").then((r) => r.data);
export const listerMatieres = (params) => client.get("/catalogue/matieres/", { params }).then((r) => r.data);
export const listerCategories = () => client.get("/catalogue/categories/").then((r) => r.data);
export const listerSemestres = () => client.get("/catalogue/semestres/").then((r) => r.data);
export const listerMotsCles = () => client.get("/catalogue/mots-cles/").then((r) => r.data);