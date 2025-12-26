import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Accueil from "./components/Pages/Accueil";
import Connexion from "./components/Pages/Connexion";
import Rendezvous from "./components/Pages/Rendezvous";
import Patient from "./components/Pages/Patient";
import Dentiste from "./components/Pages/Dentiste";
import ServiceMedical from "./components/Pages/serviceMedical.jsx";
import ValiderInscription from "./components/Pages/ValiderInscription";
import "./styles/mesStyles.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout global */}
        <Route path="/" element={<Layout />}>
          {/* Page d'accueil */}
          <Route index element={<Accueil />} />

          {/* Autres pages */}
          <Route path="connexion" element={<Connexion />} />
          <Route path="rendez-vous" element={<Rendezvous />} />
          <Route path="patient" element={<Patient />} />
          <Route path="dentiste" element={<Dentiste />} />
          <Route path="service" element={<ServiceMedical />} />
          <Route path="valider-inscription" element={<ValiderInscription />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
