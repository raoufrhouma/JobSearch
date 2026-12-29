import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Topbar = () => {
  const navigate=useNavigate()
  const handlelogaout=async()=>{
    try {
      const accesstoken = localStorage.getItem("accesstoken");
      
      const response=await axios.get("http://localhost:3001/authentification/logout", {
        headers: {
          'Authorization': `Bearer ${accesstoken}`
        }
      })
      localStorage.removeItem("accesstoken");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      toast.success("logout succesfully")
      navigate("/login")
      
    } catch (error) {
      toast.error("Erreur lors de la déconnexion")
    }
    }
  return (
    <header className="recruiter-topbar">
      <div className="recruiter-topbar__heading">
        <span className="recruiter-topbar__eyebrow">Votre espace professionnel</span>
        <h1>Bonjour, Jean <span aria-hidden="true">✦</span></h1>
      </div>
      <div className="recruiter-topbar__actions">
        <span className="recruiter-topbar__date">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 11h18" />
          </svg>
          Espace recruteur
        </span>
        <button onClick={handlelogaout} className="topbar-search" type="button" aria-label="Rechercher"> logout</button>
      
        <button className="topbar-notifications" type="button" aria-label="Notifications">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>
          <span className="topbar-notifications__dot" />
        </button>
        <div className="topbar-avatar" aria-label="Profil de Jean Dupont">JD</div>
      </div>
    </header>
  )
}

export default Topbar
