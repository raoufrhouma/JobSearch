import React from 'react'
import { NavLink, Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="recruiter-sidebar">
      <Link to="/" className="recruiter-brand" aria-label="Jober Desk, accueil">
        <span className="recruiter-brand__mark">J</span>
        <span>Jober<span className="recruiter-brand__accent">Desk</span></span>
      </Link>

      <div className="sidebar-section-label">ESPACE RECRUTEUR</div>
      <nav className="sidebar-nav" aria-label="Navigation recruteur">
        <NavLink
          to="/recurteur/candidatures"
          className={({ isActive }) => `sidebar-nav__link${isActive ? ' is-active' : ''}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span>Candidatures</span>
          <span className="sidebar-nav__count">24</span>
        </NavLink>
        <NavLink
          to="/recurteur/offres"
          className={({ isActive }) => `sidebar-nav__link${isActive ? ' is-active' : ''}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 16V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2Z" />
            <path d="M3.27 6.96A1.99 1.99 0 0 1 5.01 6h14a1.99 1.99 0 0 1 1.74.96M12 12v4M9.5 14h5" />
          </svg>
          <span>Offres</span>
        </NavLink>
      </nav>


      <div className="sidebar-spacer" />
      <Link to="/" className="sidebar-site-link">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
          <path d="M9 12h12" />
          <path d="M3 4v16" />
        </svg>
        <span>Retour au site</span>
      </Link>

      <div className="sidebar-profile">
        <div className="sidebar-profile__avatar">JD</div>
        <div className="sidebar-profile__details">
          <strong>Jean Dupont</strong>
          <span>Recruteur</span>
        </div>
        <span className="sidebar-profile__more" aria-hidden="true">···</span>
      </div>
    </aside>
  )
}

export default Sidebar
