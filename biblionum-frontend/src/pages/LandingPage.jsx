import { motion } from "framer-motion";
import { BookOpen, MessagesSquare, Search, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import bibliothequeImg from "../assets/bibliotheque.webp";
import logoIai from "../assets/logo-IAI.jpg";
import CompteurAnime from "../components/CompteurAnime";

const FONCTIONNALITES = [
  { icone: Search, titre: "Recherche intelligente", texte: "Mots-clés, filière, niveau, matière, catégorie — trouvez la bonne ressource en quelques secondes." },
  { icone: Sparkles, titre: "Recommandations personnalisées", texte: "Une sélection de ressources adaptée à votre parcours et à votre historique de consultation." },
  { icone: MessagesSquare, titre: "Espace communautaire", texte: "Posez vos questions, répondez à vos pairs, votez pour les meilleures explications." },
  { icone: ShieldCheck, titre: "Contenus validés", texte: "Chaque ressource est vérifiée par un enseignant ou un administrateur avant publication." },
];

const cascade = { animate: { transition: { staggerChildren: 0.12 } } };
const itemCascade = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-base-100">
      {/* NAVBAR */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="navbar bg-base-100/90 backdrop-blur-md border-b border-base-300/60 sticky top-0 z-50 px-6"
      >
        <div className="flex-1 flex items-center gap-2">
          <img src={logoIai} alt="Logo IAI" className="w-9 h-9 rounded-full object-cover" />
          <span className="text-xl font-bold text-primary tracking-tight">Campus</span><span className="text-xl font-bold text-secondary tracking-tight">Lib</span>
        </div>
        <div className="flex-none gap-2">
          <a href="#fonctionnalites" className="btn btn-ghost btn-sm rounded-xl hidden sm:inline-flex">Fonctionnalités</a>
          <Link to="/inscription" className="btn btn-ghost btn-sm rounded-xl hidden sm:inline-flex">S'inscrire</Link>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/connexion" className="btn btn-primary btn-sm rounded-xl">Se connecter</Link>
          </motion.div>
        </div>
      </motion.div>

      {/* HERO — fond inchangé */}
      <div
        className="hero min-h-[85vh] relative"
        style={{ backgroundImage: `url(${bibliothequeImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="hero-overlay bg-neutral/80" />
        <motion.div
          initial="initial" animate="animate" variants={cascade}
          className="hero-content text-center text-white py-20"
        >
          <div className="max-w-2xl">
            <motion.div variants={itemCascade} className="badge badge-secondary badge-lg mb-4 rounded-full px-4">
              IAI Cameroun · Centre de Douala
            </motion.div>
            <motion.h1 variants={itemCascade} className="text-4xl sm:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Toutes vos ressources pédagogiques,<br /> enfin centralisées.
            </motion.h1>
            <motion.p variants={itemCascade} className="text-lg text-white/80 mb-8 max-w-xl mx-auto leading-relaxed">
              Fini les cours perdus dans des groupes WhatsApp ou des clés USB égarées.
              CampusLib rassemble cours, TD et sujets d'examen dans un seul endroit,
              intelligent et accessible à tous les étudiants et enseignants de l'institut.
            </motion.p>
            <motion.div variants={itemCascade} className="flex flex-wrap justify-center gap-3">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link to="/inscription" className="btn btn-primary btn-lg rounded-2xl">Créer un compte</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link to="/connexion" className="btn btn-outline btn-lg rounded-2xl text-white border-white/40 hover:bg-white hover:text-neutral">
                  Se connecter
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Flèche de scroll animée en boucle — invite subtile à continuer */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs flex flex-col items-center gap-1"
        >
          <span>Découvrir</span>
          <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-white/60" />
          </div>
        </motion.div>
      </div>

      {/* STATS — compteurs animés, déclenchés au scroll */}
      <div className="stats stats-vertical sm:stats-horizontal shadow-none w-full rounded-none bg-base-200/60 border-y border-base-300/40">
        <div className="stat place-items-center py-10">
          <div className="stat-title">Ressources</div>
          <div className="stat-value text-primary"><CompteurAnime valeur={1200} suffixe="+" /></div>
          <div className="stat-desc">cours, TD et sujets déposés</div>
        </div>
        <div className="stat place-items-center py-10">
          <div className="stat-title">Filières couvertes</div>
          <div className="stat-value text-primary"><CompteurAnime valeur={8} /></div>
          <div className="stat-desc">toutes spécialités confondues</div>
        </div>
        <div className="stat place-items-center py-10">
          <div className="stat-title">Étudiants actifs</div>
          <div className="stat-value text-primary"><CompteurAnime valeur={300} suffixe="+" /></div>
          <div className="stat-desc">chaque semaine</div>
        </div>
      </div>

      {/* FONCTIONNALITÉS — cascade déclenchée au scroll, pas au chargement */}
      <div id="fonctionnalites" className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-neutral mb-3 tracking-tight">Une bibliothèque, quatre piliers</h2>
          <p className="text-base-content/50 max-w-xl mx-auto">
            Conçue pour que chaque étudiant trouve la bonne ressource, au bon moment.
          </p>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {FONCTIONNALITES.map(({ icone: Icone, titre, texte }) => (
            <motion.div
              key={titre}
              variants={itemCascade}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-base-100 border border-base-300/60 hover:border-primary/30 hover:shadow-xl transition-shadow p-6 text-center"
            >
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.4 }}
                className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4"
              >
                <Icone size={22} />
              </motion.div>
              <h3 className="font-semibold text-base mb-2">{titre}</h3>
              <p className="text-sm text-base-content/50 leading-relaxed">{texte}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA FINAL */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-gradient-to-br from-primary to-teal-900 text-primary-content"
      >
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-secondary/20 blur-3xl"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
          <motion.div whileHover={{ rotate: -8 }} className="inline-block mb-5">
            <Upload size={36} />
          </motion.div>
          <h2 className="text-3xl font-bold mb-3 tracking-tight">Vous avez des ressources à partager ?</h2>
          <p className="mb-8 text-primary-content/70 text-lg">
            Enseignants et étudiants peuvent déposer cours, TD et rapports en quelques clics.
          </p>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-block">
            <Link to="/inscription" className="btn btn-secondary btn-lg rounded-2xl">Rejoindre CampusLib</Link>
          </motion.div>
        </div>
      </motion.div>

      {/* FOOTER */}
      <footer className="footer footer-center bg-neutral text-neutral-content p-10">
        <aside className="flex items-center gap-2">
          <BookOpen size={20} />
          <p className="text-sm text-neutral-content/60">© 2026 CampusLib — IAI Cameroun, Centre d'Excellence Technologique Paul BIYA, Douala</p>
        </aside>
      </footer>
    </div>
  );
}