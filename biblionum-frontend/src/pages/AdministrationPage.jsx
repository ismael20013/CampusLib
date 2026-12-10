import { BarChart3,  Download,  TrendingUp, Users2 } from "lucide-react";
import { useEffect, useState } from "react";
import { obtenirStatistiques } from "../api/admin";
//==============

import { Check, Eye, X } from "lucide-react";
import { useRef } from "react";
import { listerRessources, validerRessource } from "../api/resources";
import { useToast } from "../context/ToastContext";
import { Search, Trash2 } from "lucide-react";
import { listerUtilisateurs, modifierUtilisateur, supprimerUtilisateur } from "../api/admin";
import {useAuth} from "../context/AuthContext";
import { creerUtilisateur } from "../api/admin";




const ONGLETS = [
  { id: "stats", label: "Statistiques" },
  { id: "validation", label: "Validation des ressources" },
  { id: "utilisateurs", label: "Utilisateurs" },
  { id: "catalogue", label: "Catégories & filières" },
];


export default function AdministrationPage() {
  
  const [ongletActif, setOngletActif] = useState("stats");
  // à l'intérieur du composant :

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral">Administration</h1>
        <p className="text-base-content/70 mt-1">Gestion de la plateforme CampusLib.</p>
      </div>

    <div role="tablist" className="tabs tabs-boxed w-fit">
  {ONGLETS.map((o) => (
    <button
      key={o.id}
      type="button"
      role="tab"
      className={`tab ${ongletActif === o.id ? "tab-active" : ""}`}
      onClick={() => setOngletActif(o.id)}
    >
      {o.label}
    </button>
  ))}
</div>

      {ongletActif === "stats" && <OngletStatistiques />}
      {ongletActif === "validation" && <OngletValidation />}
    {ongletActif === "utilisateurs" && <OngletUtilisateurs />}
      {ongletActif === "catalogue" && <OngletCatalogue />}
    </div>
  );
}

function OngletStatistiques() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    obtenirStatistiques().then(setStats);
  }, []);

  if (!stats) {
    return <span className="loading loading-spinner text-primary" />;
  }

  return (
    <div className="space-y-6">
      <div className="stats shadow w-full grid grid-cols-2 lg:grid-cols-4">
        <div className="stat">
          <div className="stat-figure text-primary"><Users2 size={24} /></div>
          <div className="stat-title">Utilisateurs actifs</div>
          <div className="stat-value text-primary">{stats.utilisateurs_actifs}</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-warning"><BarChart3 size={24} /></div>
          <div className="stat-title">En attente</div>
          <div className="stat-value text-warning">{stats.ressources_en_attente}</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-success"><TrendingUp size={24} /></div>
          <div className="stat-title">Approuvées</div>
          <div className="stat-value text-success">{stats.ressources_approuvees}</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-primary"><Download size={24} /></div>
          <div className="stat-title">Téléchargements</div>
          <div className="stat-value">{stats.total_telechargements}</div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300">
        <div className="card-body">
          <h2 className="card-title text-lg">Documents les plus populaires</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr><th>Titre</th><th>Matière</th><th className="text-right">Téléchargements</th></tr>
              </thead>
              <tbody>
                {stats.documents_populaires.map((d) => (
                  <tr key={d.id}>
                    <td>{d.titre}</td>
                    <td>{d.matiere_nom}</td>
                    <td className="text-right font-mono">{d.nombre_telechargements}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}


function OngletValidation() {
  const [ressources, setRessources] = useState(null);
  const { afficherToast } = useToast();

  // On ne stocke que l'id de la ressource qu'on est en train de rejeter —
  // même pattern que reponseEnEdition tout à l'heure : une seule variable
  // pour représenter "laquelle, parmi la liste, est concernée en ce moment".
  const [ressourceARejeter, setRessourceARejeter] = useState(null);
  const [motif, setMotif] = useState("");
  const dialogRef = useRef(null);

  function charger() {
    listerRessources({ statut: "en_attente" }).then((data) => setRessources(data.results || data));
  }

  useEffect(() => {
    charger();
  }, []);

  async function approuver(id) {
    await validerRessource(id, true);
    afficherToast("Ressource approuvée.");
    setRessources((r) => r.filter((res) => res.id !== id));
  }

  function ouvrirRejet(id) {
    setRessourceARejeter(id);
    setMotif("");
    dialogRef.current.showModal();
  }

  async function confirmerRejet(e) {
    e.preventDefault();
    await validerRessource(ressourceARejeter, false, motif);
    afficherToast("Ressource rejetée.");
    setRessources((r) => r.filter((res) => res.id !== ressourceARejeter));
    dialogRef.current.close();
  }

  if (ressources === null) return <span className="loading loading-spinner text-primary" />;

  if (ressources.length === 0) {
    return <div className="alert"><span>Aucune ressource en attente de validation.</span></div>;
  }

  return (
    <div className="space-y-3">
      {ressources.map((r) => (
        <div key={r.id} className="card bg-base-100 border border-base-300">
          <div className="card-body p-4 flex-row items-center justify-between">
            <div>
              <p className="font-medium">{r.titre}</p>
              <p className="text-xs text-base-content/60">
                {r.auteur_nom} · {r.matiere_nom} · {r.filiere_nom}
              </p>
            </div>
            <div className="flex gap-2">
              <a href={`/ressources/${r.id}`} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <Eye size={16} /> Consulter
              </a>
              <button onClick={() => approuver(r.id)} className="btn btn-success btn-sm">
                <Check size={16} /> Approuver
              </button>
              <button onClick={() => ouvrirRejet(r.id)} className="btn btn-error btn-sm btn-outline">
                <X size={16} /> Rejeter
              </button>
            </div>
          </div>
        </div>
      ))}

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-3">Motif du rejet</h3>
          <form onSubmit={confirmerRejet} className="space-y-3">
            <textarea
              className="textarea textarea-bordered w-full"
              rows={3}
              placeholder="Expliquez pourquoi cette ressource est rejetée…"
              value={motif}
              onChange={(e) => setMotif(e.target.value)}
              required
            />
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={() => dialogRef.current.close()}>
                Annuler
              </button>
              <button type="submit" className="btn btn-error">Confirmer le rejet</button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop"><button>fermer</button></form>
      </dialog>
    </div>
  );
}






const ROLES = [
  { valeur: "etudiant", libelle: "Étudiant" },
  { valeur: "enseignant", libelle: "Enseignant" },
  { valeur: "administrateur", libelle: "Administrateur" },
];

function OngletUtilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState(null);
  const [recherche, setRecherche] = useState("");
  const { afficherToast } = useToast();
  const { utilisateur: moi } = useAuth();

  useEffect(() => {
    const minuteur = setTimeout(() => {
      listerUtilisateurs(recherche ? { search: recherche } : {})
        .then((data) => setUtilisateurs(data.results || data));
    }, 300);
    return () => clearTimeout(minuteur);
  }, [recherche]);

  async function changerRole(id, role) {
    await modifierUtilisateur(id, { role });
    setUtilisateurs((liste) => liste.map((u) => (u.id === id ? { ...u, role } : u)));
    afficherToast("Rôle mis à jour.");
  }

  async function basculerActivation(id, actif) {
    await modifierUtilisateur(id, { is_active: actif });
    setUtilisateurs((liste) => liste.map((u) => (u.id === id ? { ...u, is_active: actif } : u)));
    afficherToast(actif ? "Compte réactivé." : "Compte suspendu.");
  }

  async function supprimer(id) {
    if (!window.confirm("Supprimer définitivement ce compte ?")) return;
    await supprimerUtilisateur(id);
    setUtilisateurs((liste) => liste.filter((u) => u.id !== id));
    afficherToast("Compte supprimé.");
  }

  const dialogRef = useRef(null);
const [nouvel, setNouvel] = useState({
  username: "", password: "", first_name: "", last_name: "",
  email: "", matricule: "", role: "etudiant",
});


  async function gererCreation(e) {
  e.preventDefault();
  await creerUtilisateur(nouvel);
  setNouvel({ username: "", password: "", first_name: "", last_name: "", email: "", matricule: "", role: "etudiant" });
  dialogRef.current.close();
  afficherToast("Utilisateur créé.");
  listerUtilisateurs().then((data) => setUtilisateurs(data.results || data));
}

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">

         <label className="input input-bordered flex items-center gap-2 max-w-sm">
        <Search size={16} className="text-base-content/50" />
        <input
          className="grow"
          placeholder="Rechercher un utilisateur…"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </label>

  <button className="btn btn-primary btn-sm" onClick={() => dialogRef.current.showModal()}>
    Ajouter un utilisateur
  </button>
</div>
     

      {utilisateurs === null ? (
        <span className="loading loading-spinner text-primary" />
      ) : (
        <div className="overflow-x-auto card bg-base-100 border border-base-300">
          <table className="table">
            <thead>
              <tr>
                <th>Utilisateur</th><th>Matricule</th><th>Rôle</th><th>Statut</th><th></th>
              </tr>
            </thead>
            <tbody>
              {utilisateurs.map((u) => (
                <tr key={u.id}>
                  <td>
                    <p className="font-medium">{u.first_name} {u.last_name}</p>
                    <p className="text-xs text-base-content/60">{u.email}</p>
                  </td>
                  <td className="font-mono text-sm">{u.matricule || "—"}</td>
                  <td>
                    <select
                      className="select select-bordered select-sm"
                      value={u.role}
                      disabled={u.id === moi.id}
                      onChange={(e) => changerRole(u.id, e.target.value)}
                    >
                      {ROLES.map((r) => <option key={r.valeur} value={r.valeur}>{r.libelle}</option>)}
                    </select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      className="toggle toggle-success toggle-sm"
                      checked={u.is_active}
                      disabled={u.id === moi.id}
                      onChange={(e) => basculerActivation(u.id, e.target.checked)}
                    />
                  </td>
                  <td>
                    {u.id !== moi.id && (
                      <button onClick={() => supprimer(u.id)} className="btn btn-ghost btn-xs btn-square text-error">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
          

<dialog ref={dialogRef} className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-lg mb-3">Nouvel utilisateur</h3>
    <form onSubmit={gererCreation} className="space-y-2">
      <input className="input input-bordered w-full" placeholder="Nom d'utilisateur"
        value={nouvel.username} onChange={(e) => setNouvel((n) => ({ ...n, username: e.target.value }))} required />
      <input type="password" className="input input-bordered w-full" placeholder="Mot de passe"
        value={nouvel.password} onChange={(e) => setNouvel((n) => ({ ...n, password: e.target.value }))} required />
      <div className="grid grid-cols-2 gap-2">
        <input className="input input-bordered" placeholder="Prénom"
          value={nouvel.first_name} onChange={(e) => setNouvel((n) => ({ ...n, first_name: e.target.value }))} required />
        <input className="input input-bordered" placeholder="Nom"
          value={nouvel.last_name} onChange={(e) => setNouvel((n) => ({ ...n, last_name: e.target.value }))} required />
      </div>
      <input type="email" className="input input-bordered w-full" placeholder="E-mail"
        value={nouvel.email} onChange={(e) => setNouvel((n) => ({ ...n, email: e.target.value }))} required />
      <input className="input input-bordered w-full" placeholder="Matricule"
        value={nouvel.matricule} onChange={(e) => setNouvel((n) => ({ ...n, matricule: e.target.value }))} required />
      <select className="select select-bordered w-full" value={nouvel.role}
        onChange={(e) => setNouvel((n) => ({ ...n, role: e.target.value }))}>
        <option value="etudiant">Étudiant</option>
        <option value="enseignant">Enseignant</option>
        <option value="administrateur">Administrateur</option>
      </select>
      <div className="modal-action">
        <button type="button" className="btn btn-ghost" onClick={() => dialogRef.current.close()}>Annuler</button>
        <button type="submit" className="btn btn-primary">Créer</button>
      </div>
    </form>
  </div>
  <form method="dialog" className="modal-backdrop"><button>fermer</button></form>
</dialog>

    </div>
  );
}


//import { Trash2, X } from "lucide-react";
import {
  creerCategorie, creerFiliere, creerMatiere, creerNiveau,
  supprimerCategorie, supprimerFiliere, supprimerMatiere, supprimerNiveau,
} from "../api/admin";
import { listerCategories, listerFilieres, listerMatieres, listerNiveaux } from "../api/catalog";

function OngletCatalogue() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <GestionEntite
        titre="Filières"
        champs={[{ name: "code", label: "Code (ex: GL)" }, { name: "nom", label: "Nom complet" }]}
        lister={listerFilieres} creer={creerFiliere} supprimer={supprimerFiliere}
      />
      <GestionEntite
        titre="Niveaux"
        champs={[{ name: "libelle", label: "Libellé" }, { name: "ordre", label: "Ordre", type: "number" }]}
        lister={listerNiveaux} creer={creerNiveau} supprimer={supprimerNiveau}
      />
      <GestionEntite
        titre="Catégories"
        champs={[{ name: "libelle", label: "Libellé" }]}
        lister={listerCategories} creer={creerCategorie} supprimer={supprimerCategorie}
      />
      <GestionMatieres />
    </div>
  );
}

// --- Composant générique, réutilisé pour Filières / Niveaux / Catégories ---
function GestionEntite({ titre, champs, lister, creer, supprimer }) {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(() => Object.fromEntries(champs.map((c) => [c.name, ""])));
  const { afficherToast } = useToast();

  function charger() {
    lister().then((data) => setItems(data.results || data));
  }

  useEffect(() => {
    charger();
  }, []);

  async function gererCreation(e) {
    e.preventDefault();
    await creer(form);
    setForm(Object.fromEntries(champs.map((c) => [c.name, ""])));
    afficherToast(`${titre} — élément ajouté.`);
    charger();
  }

  async function gererSuppression(id) {
    if (!window.confirm("Supprimer cet élément ?")) return;
    await supprimer(id);
    setItems((liste) => liste.filter((i) => i.id !== id));
  }

  return (
    <div className="card bg-base-100 border border-base-300">
      <div className="card-body">
        <h3 className="card-title text-base">{titre}</h3>

        <form onSubmit={gererCreation} className="flex flex-wrap gap-2 items-end mb-3">
          {champs.map((c) => (
            <input
              key={c.name}
              type={c.type || "text"}
              className="input input-bordered input-sm w-32"
              placeholder={c.label}
              value={form[c.name]}
              onChange={(e) => setForm((f) => ({ ...f, [c.name]: e.target.value }))}
              required
            />
          ))}
          <button type="submit" className="btn btn-primary btn-sm">Ajouter</button>
        </form>

        {items === null ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span key={item.id} className="badge badge-lg gap-2">
                {item.nom || item.libelle || item.code}
                <button onClick={() => gererSuppression(item.id)}><X size={12} /></button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// --- Matières : cas particulier, deux listes déroulantes liées ---
function GestionMatieres() {
  const [items, setItems] = useState(null);
  const [filieres, setFilieres] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const [form, setForm] = useState({ nom: "", filiere: "", niveau: "" });
  const { afficherToast } = useToast();

  function charger() {
    listerMatieres().then((data) => setItems(data.results || data));
  }

  useEffect(() => {
    charger();
    listerFilieres().then((d) => setFilieres(d.results || d));
    listerNiveaux().then((d) => setNiveaux(d.results || d));
  }, []);

  async function gererCreation(e) {
    e.preventDefault();
    await creerMatiere(form);
    setForm({ nom: "", filiere: "", niveau: "" });
    afficherToast("Matière ajoutée.");
    charger();
  }

  async function gererSuppression(id) {
    if (!window.confirm("Supprimer cette matière ?")) return;
    await supprimerMatiere(id);
    setItems((liste) => liste.filter((i) => i.id !== id));
  }

  return (
    <div className="card bg-base-100 border border-base-300 lg:col-span-2">
      <div className="card-body">
        <h3 className="card-title text-base">Matières</h3>

        <form onSubmit={gererCreation} className="flex flex-wrap gap-2 items-end mb-3">
          <input className="input input-bordered input-sm w-48" placeholder="Nom de la matière"
            value={form.nom} onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))} required />
          <select className="select select-bordered select-sm" value={form.filiere}
            onChange={(e) => setForm((f) => ({ ...f, filiere: e.target.value }))} required>
            <option value="">Filière</option>
            {filieres.map((f) => <option key={f.id} value={f.id}>{f.code}</option>)}
          </select>
          <select className="select select-bordered select-sm" value={form.niveau}
            onChange={(e) => setForm((f) => ({ ...f, niveau: e.target.value }))} required>
            <option value="">Niveau</option>
            {niveaux.map((n) => <option key={n.id} value={n.id}>{n.libelle}</option>)}
          </select>
          <button type="submit" className="btn btn-primary btn-sm">Ajouter</button>
        </form>

        {items === null ? (
          <span className="loading loading-spinner loading-sm" />
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead><tr><th>Nom</th><th>Filière</th><th>Niveau</th><th></th></tr></thead>
              <tbody>
                {items.map((m) => (
                  <tr key={m.id}>
                    <td>{m.nom}</td>
                    <td>{filieres.find((f) => f.id === m.filiere)?.code}</td>
                    <td>{niveaux.find((n) => n.id === m.niveau)?.libelle}</td>
                    <td>
                      <button onClick={() => gererSuppression(m.id)} className="btn btn-ghost btn-xs btn-square text-error">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}