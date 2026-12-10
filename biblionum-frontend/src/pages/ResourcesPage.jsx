import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { listerCategories, listerFilieres, listerMatieres, listerNiveaux } from "../api/catalog";
import { basculerFavori, listerRessources } from "../api/resources";
import ResourceCard from "../components/ResourceCard";
import { motion } from "framer-motion";
import { FadeIn} from "../components/motion";
import {  conteneurCascade } from "../components/motionVariants";

const TRIS = [
  { valeur: "-date_depot", libelle: "Plus récentes" },
  { valeur: "-nombre_telechargements", libelle: "Popularité (téléchargements)" },
  { valeur: "-nombre_consultations", libelle: "Popularité (consultations)" },
];

export default function ResourcesPage() {
  const [ressources, setRessources] = useState(null);
  const [filieres, setFilieres] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [categories, setCategories] = useState([]);

  const [filtres, setFiltres] = useState({
    search: "", filiere: "", niveau: "", matiere: "", categorie: "", ordering: "-date_depot",
  });

  // Chargé une seule fois : les filtres qui ne dépendent de rien d'autre
  useEffect(() => {
    listerFilieres().then((d) => setFilieres(d.results || d));
    listerNiveaux().then((d) => setNiveaux(d.results || d));
    listerCategories().then((d) => setCategories(d.results || d));
  }, []);

  // Rechargé à chaque fois que la filière change : les matières en dépendent
  useEffect(() => {
    listerMatieres(filtres.filiere ? { filiere: filtres.filiere } : {})
      .then((d) => setMatieres(d.results || d));
  }, [filtres.filiere]);

  // Rechargé à chaque changement de n'importe quel filtre
  useEffect(() => {
    const params = Object.fromEntries(Object.entries(filtres).filter(([, v]) => v));
    setRessources(null); // signale "en cours de chargement" pendant qu'on attend
    listerRessources(params).then((d) => setRessources(d.results || d));
  }, [filtres]);

  function majFiltre(champ, valeur) {
    setFiltres((f) => ({
      ...f,
      [champ]: valeur,
      ...(champ === "filiere" ? { matiere: "" } : {}), // réinitialise la matière si on change de filière
    }));
  }

  async function gererFavori(id) {
    try {
      const { favori } = await basculerFavori(id);
      setRessources((precedentes) =>
        precedentes?.map((ressource) =>
          ressource.id === id ? { ...ressource, favori } : ressource,
        ),
      );
    } catch (erreur) {
      console.error("Impossible de modifier le favori", erreur);
    }
  }


return (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-bold text-center text-primary">Ressources pédagogiques</h1>
      <p className="text-base-content/70 mt-1 text-center text-color-base">
        Recherchez par mots-clés ou filtrez précisément.
      </p>
    </div>

    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card bg-base-100 border border-base-300/60 shadow-sm"
    >
      <div className="card-body gap-4">
        <label className="input input-bordered flex items-center gap-2">
          <Search size={16} className="text-base-content/50" />
          <input
            type="text"
            className="grow"
            placeholder="Rechercher un titre, un mot-clé…"
            value={filtres.search}
            onChange={(e) => majFiltre("search", e.target.value)}
          />
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <select
            className="select select-bordered"
            value={filtres.filiere}
            onChange={(e) => majFiltre("filiere", e.target.value)}
          >
            <option value="">Toutes filières</option>
            {filieres.map((f) => (
              <option key={f.id} value={f.id}>
                {f.code}
              </option>
            ))}
          </select>

          <select
            className="select select-bordered"
            value={filtres.niveau}
            onChange={(e) => majFiltre("niveau", e.target.value)}
          >
            <option value="">Tous niveaux</option>
            {niveaux.map((n) => (
              <option key={n.id} value={n.id}>
                {n.libelle}
              </option>
            ))}
          </select>

          <select
            className="select select-bordered"
            value={filtres.matiere}
            onChange={(e) => majFiltre("matiere", e.target.value)}
          >
            <option value="">Toutes matières</option>
            {matieres.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nom}
              </option>
            ))}
          </select>

          <select
            className="select select-bordered"
            value={filtres.categorie}
            onChange={(e) => majFiltre("categorie", e.target.value)}
          >
            <option value="">Toutes catégories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.libelle}
              </option>
            ))}
          </select>

          <select
            className="select select-bordered"
            value={filtres.ordering}
            onChange={(e) => majFiltre("ordering", e.target.value)}
          >
            {TRIS.map((t) => (
              <option key={t.valeur} value={t.valeur}>
                {t.libelle}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>

    {ressources === null ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-base-300/60 p-5 animate-pulse h-40"
          />
        ))}
      </div>
    ) : ressources.length === 0 ? (
      <FadeIn className="rounded-2xl border border-dashed border-base-300 p-12 text-center">
        <p className="text-base-content/50">
          Aucune ressource ne correspond à ces critères.
        </p>
      </FadeIn>
    ) : (
      <motion.div
        key={JSON.stringify(filtres)}
        initial="initial"
        animate="animate"
        variants={conteneurCascade}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {ressources.map((r) => (
          <ResourceCard
            key={r.id}
            ressource={r}
            onBasculerFavori={gererFavori}
          />
        ))}
      </motion.div>
    )}
  </div>
);
}