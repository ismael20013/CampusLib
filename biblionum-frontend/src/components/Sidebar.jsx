import {
  BookOpen, Clock, Heart, Home, LayoutGrid, LogOut,
  MessagesSquare, Sparkles, Upload, User,
} from "lucide-react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LienNav({ to, icone: Icone, children, end }) {
  return (
    <NavLink to={to} end={end} className="relative block">
      {({ isActive }) => (
        <div className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium z-10">
          {isActive && (
            <motion.div
              layoutId="indicateur-actif"
              className="absolute inset-0 bg-primary rounded-xl -z-10"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <Icone size={17} className={isActive ? "text-primary-content" : "text-base-content/50"} />
          <span className={isActive ? "text-primary-content" : "text-base-content/70"}>{children}</span>
        </div>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const { utilisateur, deconnecter, estAdministrateur, estEnseignant } = useAuth();

  return (
    <aside className="w-64 shrink-0 min-h-full bg-base-100 border-r border-base-300/60 flex flex-col">
      <div className="px-6 py-7 flex items-center gap-2.5">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-primary-content">
          <BookOpen size={18} />
        </div>
        <span className="text-lg font-bold tracking-tight text-primary">CampusLib</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        <LienNav to="/accueil" icone={Home} end>Accueil</LienNav>
        <LienNav to="/ressources" icone={LayoutGrid}>Ressources</LienNav>
        <LienNav to="/recommandations" icone={Sparkles}>Recommandé pour vous</LienNav>
        <LienNav to="/favoris" icone={Heart}>Favoris</LienNav>
        <LienNav to="/communaute" icone={MessagesSquare}>Communauté</LienNav>
        <LienNav to="/historique" icone={Clock}>Historique</LienNav>

        {(estEnseignant || estAdministrateur) && (
          <LienNav to="/deposer" icone={Upload}>Déposer une ressource</LienNav>
        )}

        {estAdministrateur && (
          <>
            <div className="pt-4 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wider text-base-content/30">
              Administration
            </div>
            <LienNav to="/administration" icone={LayoutGrid}>Tableau de bord</LienNav>
          </>
        )}
      </nav>

      <div className="px-4 py-5 mt-auto border-t border-base-300/60 space-y-1">
        <LienNav to="/profil" icone={User}>
          <span className="truncate">{utilisateur?.first_name || utilisateur?.username}</span>
        </LienNav>
        <button
          onClick={deconnecter}
          className="flex items-center gap-3 px-3 py-2.5 w-full text-sm font-medium text-base-content/50 hover:text-error hover:bg-error/5 rounded-xl transition-colors"
        >
          <LogOut size={17} /> Déconnexion
        </button>
      </div>
    </aside>
  );
}