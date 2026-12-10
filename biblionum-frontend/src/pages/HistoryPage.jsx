import { Clock, Download, Eye, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  listerHistoriqueConsultations,
  listerHistoriqueRecherches,
  listerHistoriqueTelechargements,
} from "../api/interactions";

const ONGLETS = [
  { id: "consultations", label: "Consultations", icone: Eye },
  { id: "telechargements", label: "Téléchargements", icone: Download },
  { id: "recherches", label: "Recherches", icone: Search },
];

export default function HistoryPage() {
  const [ongletActif, setOngletActif] = useState("consultations");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Clock className="text-primary" size={24} />
        <h1 className="text-3xl font-bold text-neutral">Mon historique</h1>
      </div>

      <div role="tablist" className="tabs tabs-boxed w-fit">
        {ONGLETS.map((o) => {
          const Icone = o.icone;

          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              className={`tab gap-1 ${ongletActif === o.id ? "tab-active" : ""}`}
              onClick={() => setOngletActif(o.id)}
            >
              <Icone size={14} /> {o.label}
            </button>
          );
        })}
      </div>

      {ongletActif === "consultations" && (
        <ListeHistorique charger={listerHistoriqueConsultations} champDate="date_consultation" vide="Aucune ressource consultée pour l'instant." />
      )}
      {ongletActif === "telechargements" && (
        <ListeHistorique charger={listerHistoriqueTelechargements} champDate="date_telechargement" vide="Aucun téléchargement pour l'instant." />
      )}
      {ongletActif === "recherches" && <ListeRecherches />}
    </div>
  );
}

// Réutilisé pour Consultations ET Téléchargements — même structure exacte
// (une ressource + une date), seul le champ de date et l'endpoint changent.
function ListeHistorique({ charger, champDate, vide }) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    charger().then((data) => setItems(data.results || data));
  }, [charger]);

  if (items === null) return <span className="loading loading-spinner text-primary" />;
  if (items.length === 0) return <div className="alert"><span>{vide}</span></div>;

  return (
    <div className="card bg-base-100 border border-base-300">
      <div className="card-body p-0">
        <table className="table">
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <Link to={`/ressources/${item.ressource}`} className="link link-hover font-medium">
                    {item.ressource_titre}
                  </Link>
                </td>
                <td className="text-right text-sm text-base-content/60">
                  {new Date(item[champDate]).toLocaleString("fr-FR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ListeRecherches() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    listerHistoriqueRecherches().then((data) => setItems(data.results || data));
  }, []);

  if (items === null) return <span className="loading loading-spinner text-primary" />;
  if (items.length === 0) return <div className="alert"><span>Aucune recherche enregistrée pour l'instant.</span></div>;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item.id} className="badge badge-lg gap-2" title={new Date(item.date_recherche).toLocaleString("fr-FR")}>
          {item.terme}
        </span>
      ))}
    </div>
  );
}