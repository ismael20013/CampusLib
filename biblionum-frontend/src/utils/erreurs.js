/**
 * Traduit une erreur axios en message compréhensible pour l'utilisateur.
 * Centralise cette logique une seule fois, plutôt que de la deviner
 * à chaque endroit où une requête peut échouer.
 */
export function messageErreur(erreur, messageParDefaut = "Une erreur est survenue.") {
  // Aucune réponse du tout : le serveur est injoignable (coupure réseau,
  // Neon en veille, backend arrêté...)
  if (!erreur.response) {
    return "Impossible de contacter le serveur. Vérifiez votre connexion et réessayez.";
  }

  const { status, data } = erreur.response;

  if (status === 401) return "Votre session a expiré, reconnectez-vous.";
  if (status === 403) return "Vous n'avez pas la permission d'effectuer cette action.";
  if (status === 404) return "Cet élément n'existe plus ou a été supprimé.";
  if (status >= 500) return "Le serveur rencontre un problème. Réessayez dans quelques instants.";

  // Erreurs de validation Django (400) : le backend renvoie souvent
  // { detail: "..." } ou { champ: ["message"] }
  if (data?.detail) return data.detail;
  if (typeof data === "object") {
    const premiereErreur = Object.values(data)[0];
    if (premiereErreur) return [].concat(premiereErreur)[0];
  }

  return messageParDefaut;
}