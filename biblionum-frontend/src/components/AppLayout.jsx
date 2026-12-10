import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  const location = useLocation();
  const drawerRef = useRef(null);

  // Ferme automatiquement le tiroir mobile après un clic sur un lien
  useEffect(() => {
    if (drawerRef.current) drawerRef.current.checked = false;
  }, [location.pathname]);

  return (
    <div className="drawer lg:drawer-open">
      <input ref={drawerRef} id="app-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col min-h-screen bg-base-200">
        {/* Barre du haut, visible UNIQUEMENT en dessous de la largeur "lg" */}
        <div className="lg:hidden flex items-center gap-3 bg-base-100 border-b border-base-300 px-4 py-3 sticky top-0 z-30">
          <label htmlFor="app-drawer" className="btn btn-square btn-ghost btn-sm">
            <Menu size={20} />
          </label>
          <span className="text-lg font-bold text-primary">CampusLib</span>
        </div>

       <main className="flex-1 p-4 sm:p-8 bg-base-200/40">
          <Outlet />
        </main>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="app-drawer" aria-label="Fermer le menu" className="drawer-overlay"></label>
        <Sidebar />
      </div>
    </div>
  );
}