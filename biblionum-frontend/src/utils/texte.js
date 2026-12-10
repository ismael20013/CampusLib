export function nettoyerNom(valeur) {
  return valeur.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, "");
}