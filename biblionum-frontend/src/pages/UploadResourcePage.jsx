import { motion } from "framer-motion";
import { FileText, Upload, UploadCloud, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  listerCategories, listerFilieres, listerMatieres,
  listerMotsCles, listerNiveaux, listerSemestres,
} from "../api/catalog";
import { deposerRessource, modifierRessource, obtenirRessource } from "../api/resources";
import { FadeIn } from "../components/motion";
import { useToast } from "../context/ToastContext";

function ZoneFichier({ fichier, onChange, obligatoire }) {
  const [survol, setSurvol] = useState(false);

  function gererDepot(e) {
    e.preventDefault();
    setSurvol(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onChange(f);
  }

  return (
    <div>
      <label className="text-xs font-medium text-base-content/50 mb-1.5 block">
        Fichier (PDF, DOCX…) {!obligatoire && <span className="text-base-content/30">— optionnel, laissez vide pour conserver l'actuel</span>}
      </label>

      <motion.div
        onDragOver={(e) => { e.preventDefault(); setSurvol(true); }}
        onDragLeave={() => setSurvol(false)}
        onDrop={gererDepot}
        animate={{ borderColor: survol ? "var(--color-primary)" : "transparent", scale: survol ? 1.01 : 1 }}
        className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
          survol ? "bg-primary/5" : "bg-base-200/40 border-base-300"
        }`}
      >
        <input
          type="file"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => onChange(e.target.files[0])}
        />

        {fichier ? (
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
              <FileText size={18} />
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-medium truncate max-w-[220px]">{fichier.name}</p>
              <p className="text-xs text-base-content/40">{(fichier.size / 1024 / 1024).toFixed(2)} Mo</p>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
              className="btn btn-ghost btn-xs btn-square relative z-10"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-3">
            <UploadCloud size={28} className="text-base-content/25" />
            <p className="text-sm text-base-content/50">
              <span className="text-primary font-medium">Cliquez pour choisir</span> ou glissez-déposez un fichier
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function UploadResourcePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const modeEdition = !!id;
  const { afficherToast } = useToast();

  const [filieres, setFilieres] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [semestres, setSemestres] = useState([]);
  const [categories, setCategories] = useState([]);
  const [motsCles, setMotsCles] = useState([]);

  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  const [form, setForm] = useState({
    titre: "", description: "", fichier: null,
    filiere: "", niveau: "", matiere: "", semestre: "", categorie: "",
    mots_cles: [],
  });

  useEffect(() => {
    listerFilieres().then((d) => setFilieres(d.results || d));
    listerNiveaux().then((d) => setNiveaux(d.results || d));
    listerSemestres().then((d) => setSemestres(d.results || d));
    listerCategories().then((d) => setCategories(d.results || d));
    listerMotsCles().then((d) => setMotsCles(d.results || d));
  }, []);

  useEffect(() => {
    listerMatieres(form.filiere ? { filiere: form.filiere } : {}).then((d) => setMatieres(d.results || d));
  }, [form.filiere]);

  useEffect(() => {
    if (!modeEdition) return;
    obtenirRessource(id).then((r) => {
      setForm({
        titre: r.titre, description: r.description, fichier: null,
        filiere: r.filiere, niveau: r.niveau, matiere: r.matiere,
        semestre: r.semestre || "", categorie: r.categorie,
        mots_cles: r.mots_cles_detail.map((m) => m.id),
      });
    });
  }, [id, modeEdition]);

  function majChamp(champ, valeur) {
    setForm((f) => ({ ...f, [champ]: valeur, ...(champ === "filiere" ? { matiere: "" } : {}) }));
  }

  function basculerMotCle(id) {
    setForm((f) => ({
      ...f,
      mots_cles: f.mots_cles.includes(id) ? f.mots_cles.filter((mc) => mc !== id) : [...f.mots_cles, id],
    }));
  }

  async function gererEnvoi(e) {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);

    const donnees = new FormData();
    donnees.append("titre", form.titre);
    donnees.append("description", form.description);
    if (form.fichier) donnees.append("fichier", form.fichier);
    donnees.append("filiere", form.filiere);
    donnees.append("niveau", form.niveau);
    donnees.append("matiere", form.matiere);
    donnees.append("semestre", form.semestre);
    donnees.append("categorie", form.categorie);
    form.mots_cles.forEach((mid) => donnees.append("mots_cles", mid));

    try {
      const ressource = modeEdition ? await modifierRessource(id, donnees) : await deposerRessource(donnees);
      afficherToast(modeEdition ? "Ressource modifiée avec succès." : "Ressource déposée — en attente de validation.");
      navigate(`/ressources/${ressource.id}`);
    } catch {
      setErreur("L'opération a échoué — vérifiez les champs obligatoires.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <FadeIn className="flex items-center gap-4 mb-7">
        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary">
          <Upload size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {modeEdition ? "Modifier la ressource" : "Déposer une ressource"}
          </h1>
          <p className="text-base-content/50 text-sm">
            {modeEdition ? "Mettez à jour les informations ci-dessous" : "Sera visible après validation par un enseignant ou un administrateur"}
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <form onSubmit={gererEnvoi} className="rounded-2xl bg-base-100 border border-base-300/60 shadow-sm p-7 space-y-5">
          <input
            className="input input-bordered rounded-xl w-full text-base font-medium"
            placeholder="Titre de la ressource"
            value={form.titre} onChange={(e) => majChamp("titre", e.target.value)} required
          />

          <textarea
            className="textarea textarea-bordered rounded-xl w-full"
            rows={3} placeholder="Description (optionnelle)"
            value={form.description} onChange={(e) => majChamp("description", e.target.value)}
          />

          <ZoneFichier
            fichier={form.fichier}
            onChange={(f) => majChamp("fichier", f)}
            obligatoire={!modeEdition}
          />

          <div className="grid grid-cols-2 gap-3">
            <select className="select select-bordered rounded-xl" value={form.filiere}
              onChange={(e) => majChamp("filiere", e.target.value)} required>
              <option value="">Filière</option>
              {filieres.map((f) => <option key={f.id} value={f.id}>{f.code}</option>)}
            </select>
            <select className="select select-bordered rounded-xl" value={form.niveau}
              onChange={(e) => majChamp("niveau", e.target.value)} required>
              <option value="">Niveau</option>
              {niveaux.map((n) => <option key={n.id} value={n.id}>{n.libelle}</option>)}
            </select>
            <select className="select select-bordered rounded-xl" value={form.matiere}
              onChange={(e) => majChamp("matiere", e.target.value)} required>
              <option value="">Matière</option>
              {matieres.map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}
            </select>
            <select className="select select-bordered rounded-xl" value={form.semestre}
              onChange={(e) => majChamp("semestre", e.target.value)}>
              <option value="">Semestre</option>
              {semestres.map((s) => <option key={s.id} value={s.id}>{s.libelle}</option>)}
            </select>
          </div>

          <select className="select select-bordered rounded-xl w-full" value={form.categorie}
            onChange={(e) => majChamp("categorie", e.target.value)} required>
            <option value="">Catégorie</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.libelle}</option>)}
          </select>

          <div>
            <label className="text-xs font-medium text-base-content/50 mb-2 block">Mots-clés</label>
            <div className="flex flex-wrap gap-2">
              {motsCles.map((mc) => {
                const actif = form.mots_cles.includes(mc.id);
                return (
                  <motion.button
                    type="button" key={mc.id}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => basculerMotCle(mc.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      actif ? "bg-primary text-primary-content border-primary" : "border-base-300 text-base-content/60 hover:border-primary/40"
                    }`}
                  >
                    {mc.libelle}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {erreur && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="alert alert-error rounded-xl text-sm">
              <span>{erreur}</span>
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={envoi}
            className="btn btn-primary w-full rounded-xl h-12"
          >
            {envoi ? (
              <span className="loading loading-spinner loading-sm" />
            ) : modeEdition ? "Enregistrer les modifications" : (<><Upload size={18} /> Déposer</>)}
          </motion.button>
        </form>
      </FadeIn>
    </div>
  );
}