
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dasboard";
import Utilisateurs from "./pages/Utilisateurs";
import Layout from "./layouts/Layout";
import Parametres from "./pages/Parametres";
import Logout from "./pages/Logout";
import Login from "./pages/Login";
import Organismes from "./pages/Organismes";
import Badges from "./pages/Badges";
import NT from "./pages/NT";
import Statistiques from "./pages/Statistiques";
import UserPasswordChange from "./pages/UserPasswordChange";
import Paiements from "./pages/Paiements";


export default function App() {

  const [isConnected, setIsConnected] = useState(
    () => !!sessionStorage.getItem("token")
  );

  function connecter() {
    setIsConnected(true);
  }

  function deconnecter() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setIsConnected(false);
  }

  return (
    <BrowserRouter basename="/Tca.Web">

      <Routes>

        {/* Page Login */}
        <Route
          path="/login"
          element={
            isConnected
              ? <Navigate to="/" replace />
              : <Login onLogin={connecter} />
          }
        />

        {/* Pages protégées */}
        <Route
          element={
            isConnected
              ? <Layout />
              : <Navigate to="/login" replace />
          }
        >         

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/badges"
            element={<Badges etat="50" typeBadge="0" />}
          />

          <Route
            path="/impressions"
            element={<Badges etat="60" typeBadge="1" />}
          />

          <Route
            path="/tcavalides"
            element={<Badges etat="70" typeBadge="2" />}
          />

          <Route
            path="/tcaInvalides"
            element={<Badges etat="80" typeBadge="3" />}
          />

          <Route
            path="/nt"
            element={<NT />}
          />

          <Route
            path="/paiements"
            element={<Paiements />}
          />

          <Route
            path="/statistiques"
            element={<Statistiques />}
          />

          <Route
            path="/organismes"
            element={<Organismes />}
          />
          <Route
            path="/utilisateurs"
            element={<Utilisateurs />}
          />

          <Route
            path="/parametres"
            element={<Parametres />}
          />

          <Route
            path="/userPasswordChange"
            element={<UserPasswordChange />}
          />
          
          <Route
            path="/logout"
            element={<Logout onLogout={deconnecter} />}
          />

        </Route>

        {/* Route inconnue */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}
