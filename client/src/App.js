 import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { 
  FaHome, FaUsers, FaUserShield, FaSave, 
  FaBars, FaTimes, FaUserCircle 
} from "react-icons/fa";

const URL_BACKEND = "http://localhost:3001";

function App() {
  const [isOpen, setIsOpen] = useState(false); // État pour le menu burger
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [users, setUsers] = useState([]);

  // Fonction pour basculer le menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Charger les utilisateurs
  const fetchUser = async () => {
    try {
      const res = await fetch(`${URL_BACKEND}/user`);
      const data = await res.json();
      setUsers(data);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { fetchUser(); }, []);

  const styles = {
    navbar: {
      background: "#2c3e50",
      color: "white",
      padding: "1rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "relative",
      zIndex: 1000
    },
    navLinks: {
      display: "flex",
      gap: "20px",
      // Logique Responsive :
      flexDirection: window.innerWidth < 768 ? "column" : "row",
      position: window.innerWidth < 768 ? "absolute" : "static",
      top: "100%",
      left: 0,
      width: "100%",
      background: "#2c3e50",
      padding: window.innerWidth < 768 && isOpen ? "20px" : "0",
      height: window.innerWidth < 768 && !isOpen ? "0" : "auto",
      overflow: "hidden",
      transition: "0.3s ease-in-out",
      textAlign: "center"
    },
    burger: {
      display: window.innerWidth < 768 ? "block" : "none",
      fontSize: "1.8rem",
      cursor: "pointer",
      color: "#27ae60"
    },
    link: ({ isActive }) => ({
      color: isActive ? "#27ae60" : "white",
      textDecoration: "none",
      fontWeight: "bold",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      padding: "10px"
    }),
    container: { padding: "20px", maxWidth: "800px", margin: "0 auto" }
  };

  return (
    <Router>
      <div style={{ fontFamily: "Segoe UI, sans-serif", minHeight: "100vh", backgroundColor: "#f4f7f6" }}>
        
        {/* HEADER AVEC BURGER */}
        <header style={styles.navbar}>
          <div style={{ fontWeight: "bold", fontSize: "1.3rem" }}>CORE NEXUS</div>
          
          {/* Icône Burger (visible uniquement sur mobile) */}
          <div onClick={toggleMenu} style={styles.burger}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>

          {/* Liens de Navigation */}
          <nav style={styles.navLinks}>
            <NavLink to="/" style={styles.link} onClick={() => setIsOpen(false)}>
              <FaHome /> Accueil
            </NavLink>
            <NavLink to="/gestion" style={styles.link} onClick={() => setIsOpen(false)}>
              <FaUsers /> Clients
            </NavLink>
            <NavLink to="/inscription" style={styles.link} onClick={() => setIsOpen(false)}>
              <FaUserShield /> Inscription
            </NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={
            <div style={{ textAlign: "center", padding: "50px" }}>
              <h1>Bienvenue</h1>
              <p>Solution de gestion pour le marché Guinéen.</p>
            </div>
          } />
          
          <Route path="/gestion" element={
            <div style={styles.container}>
              <h2>Gestion Clients</h2>
              {/* Ton formulaire et ta liste ici */}
              <ul style={{ listStyle: "none", padding: 0 }}>
                {users.map(u => (
                  <li key={u._id} style={{ background: "white", margin: "10px 0", padding: "15px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
                    <FaUserCircle color="#bdc3c7" size={24} />
                    <strong>{u.nom.toUpperCase()}</strong> {u.prenom}
                  </li>
                ))}
              </ul>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;