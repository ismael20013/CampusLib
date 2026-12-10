import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ rolesAutorises }) {
  const { estConnecte, chargement , utilisateur } = useAuth();
  const location = useLocation();

  if (chargement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!estConnecte) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }


  if (rolesAutorises && !rolesAutorises.includes(utilisateur.role)) {
    return <Navigate to="/accueil" replace />;
  }

  return <Outlet />;
}