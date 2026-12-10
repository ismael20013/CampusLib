import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import  ResourcesPage from  "./pages/ResourcesPage";
import UploadResourcePage from "./pages/UploadResourcePage";
import ResourceDetailPage from "./pages/ResourceDetailPage";
import CommunityPage from "./pages/CommunityPage";
import QuestionDetailPage from "./pages/QuestionDetailPage";
import AdministrationPage from "./pages/AdministrationPage";
import ProfilPage from "./pages/ProfilPage";
import FavoritesPage from "./pages/FavoritesPage";
import RecommendationsPage from "./pages/RecommendationsPage";
import HistoryPage from "./pages/HistoryPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/connexion" element={<LoginPage />} />
      <Route path="/inscription" element={<RegisterPage />} />
      <Route path="/mot-de-passe-oublie" element={<ForgotPasswordPage />} />
      <Route path="/reinitialiser-mot-de-passe/:uid/:token" element={<ResetPasswordPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/accueil" element={<HomePage />} />
          <Route path="/ressources" element={<ResourcesPage />} />

        </Route>
            <Route element={<ProtectedRoute rolesAutorises={["enseignant", "administrateur"]} />}>
                       <Route path="/deposer" element={<UploadResourcePage />} />
                       <Route path="/ressources/:id/modifier" element={<UploadResourcePage />} />
             </Route>

           <Route path="/ressources/:id" element={<ResourceDetailPage />} />
         
           <Route path="/communaute" element={<CommunityPage />} />
           <Route path="/communaute/:id" element={<QuestionDetailPage />} />

           <Route element={<ProtectedRoute rolesAutorises={["administrateur"]} />} /> 
           <Route path="/administration" element={<AdministrationPage />} />
           <Route path="/profil" element={<ProfilPage />} />
           <Route path="/favoris" element={<FavoritesPage />} />
            <Route path="/recommandations" element={<RecommendationsPage />} />
            <Route path="/historique" element={<HistoryPage />} />
           
      </Route>
   
    </Routes>
  );
}

export default App;