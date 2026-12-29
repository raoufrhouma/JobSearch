import React from 'react'
import './Gestionoffer.css'

const offers = [
  { title: 'Développeur·se Front-end', department: 'Équipe Produit', type: 'CDI', location: 'Paris · Hybride', applications: 24, published: '12 juin 2024', status: 'Publiée', tone: 'published', initials: 'F' },
  { title: 'Product Designer UX/UI', department: 'Design', type: 'CDI', location: 'Lyon · Hybride', applications: 18, published: '10 juin 2024', status: 'Publiée', tone: 'published', initials: 'D' },
  { title: 'Chef·fe de projet digital', department: 'Marketing', type: 'CDD', location: 'Paris · Sur site', applications: 12, published: '08 juin 2024', status: 'En pause', tone: 'paused', initials: 'M' },
  { title: 'Développeur·se Full-stack', department: 'Équipe Tech', type: 'CDI', location: 'À distance', applications: 0, published: '—', status: 'Brouillon', tone: 'draft', initials: 'T' },
  { title: 'Chargé·e de communication', department: 'Communication', type: 'Stage', location: 'Bordeaux · Hybride', applications: 31, published: '02 mai 2024', status: 'Expirée', tone: 'expired', initials: 'C' },
]

const stats = [
  { label: 'Offres au total', value: '12', caption: 'Toutes vos offres', icon: '▤', tone: 'red' },
  { label: 'Offres actives', value: '08', caption: 'Visibles par les candidats', icon: '↗', tone: 'green' },
  { label: 'Candidatures reçues', value: '85', caption: 'Sur vos offres actives', icon: '♧', tone: 'blue' },
]

const Gestionoffer = () => {
  return (
    <section className="offer-page" aria-labelledby="offer-page-title">
      <div className="offer-page__intro">
        <div>
          <div className="offer-breadcrumb">Recrutement <span>/</span> Offres d’emploi</div>
          <h2 id="offer-page-title">Gestion des offres</h2>
          <p>Créez, suivez et gérez toutes vos offres d’emploi au même endroit.</p>
        </div>
        <button className="offer-create-button" type="button">
          <span aria-hidden="true">＋</span>
          Créer une offre
        </button>
      </div>

      <div className="offer-stats">
        {stats.map((stat) => (
          <article className="offer-stat" key={stat.label}>
            <div className="offer-stat__top">
              <span>{stat.label}</span>
              <span className={`offer-stat__icon offer-stat__icon--${stat.tone}`} aria-hidden="true">{stat.icon}</span>
            </div>
            <strong>{stat.value}</strong>
            <span className="offer-stat__caption">{stat.caption}</span>
          </article>
        ))}
      </div>

      <div className="offer-list-card">
        <div className="offer-list-card__header">
          <div>
            <h3>Vos offres d’emploi</h3>
            <p>Retrouvez et suivez les offres publiées par votre entreprise.</p>
          </div>
          <label className="offer-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input type="search" placeholder="Rechercher une offre" aria-label="Rechercher une offre" />
          </label>
        </div>

        <div className="offer-filters" role="group" aria-label="Filtrer les offres">
          <button className="offer-filter is-selected" type="button">Toutes <span>12</span></button>
          <button className="offer-filter" type="button">Publiées <span>08</span></button>
          <button className="offer-filter" type="button">Brouillons <span>02</span></button>
          <button className="offer-filter" type="button">Archivées <span>02</span></button>
        </div>

        <div className="offer-table-wrap">
          <table className="offer-table">
            <thead>
              <tr>
                <th scope="col">Offre</th>
                <th scope="col">Type &amp; lieu</th>
                <th scope="col">Candidatures</th>
                <th scope="col">Date de publication</th>
                <th scope="col">Statut</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.title}>
                  <td>
                    <div className="offer-title-cell">
                      <span className={`offer-company-mark offer-company-mark--${offer.tone}`} aria-hidden="true">{offer.initials}</span>
                      <span className="offer-title-details">
                        <strong>{offer.title}</strong>
                        <span>{offer.department}</span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="offer-type">{offer.type}</span>
                    <span className="offer-location">{offer.location}</span>
                  </td>
                  <td>
                    <span className="offer-application-count">{offer.applications}</span>
                    <span className="offer-application-label">candidatures</span>
                  </td>
                  <td className="offer-date">{offer.published}</td>
                  <td><span className={`offer-status offer-status--${offer.tone}`}>{offer.status}</span></td>
                  <td>
                    <button className="offer-more" type="button" aria-label={`Plus d'options pour ${offer.title}`}>···</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="offer-list-card__footer">
          <span>Affichage de <strong>5</strong> offres sur <strong>12</strong></span>
          <span className="offer-pagination">‹ <b>1</b> <span>2</span> <span>3</span> ›</span>
        </div>
      </div>
    </section>
  )
}

export default Gestionoffer
