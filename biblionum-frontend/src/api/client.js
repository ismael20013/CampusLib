import axios from "axios";

// L'adresse de ton backend Django
const BASE_URL = "http://localhost:8000/api";

const client = axios.create({ baseURL: BASE_URL });

// Un "intercepteur de requête" : une fonction que axios exécute
// AUTOMATIQUEMENT juste avant d'envoyer chaque appel HTTP.
client.interceptors.request.use((config) => {
  const access = localStorage.getItem("biblionum_access");
  if (access) {
    config.headers.Authorization = `Bearer ${access}`;
  }
  return config;
});

// Rafraîchissement automatique quand le token d'accès a expiré
client.interceptors.response.use(
  (response) => response, // si tout va bien, on ne touche à rien
  async (error) => {
    const requeteOriginale = error.config;
    const refresh = localStorage.getItem("biblionum_refresh");

    if (error.response?.status === 401 && refresh && !requeteOriginale._retry) {
      requeteOriginale._retry = true; // évite une boucle infinie si le refresh échoue aussi
      try {
        const { data } = await axios.post(`${BASE_URL}/comptes/connexion/rafraichir/`, { refresh });
        localStorage.setItem("biblionum_access", data.access);
        requeteOriginale.headers.Authorization = `Bearer ${data.access}`;
        return client(requeteOriginale); // on rejoue la requête, cette fois avec le bon token
      } catch {
        localStorage.removeItem("biblionum_access");
        localStorage.removeItem("biblionum_refresh");
        window.location.href = "/connexion";
      }
    }
    return Promise.reject(error);
  }
);
export default client;