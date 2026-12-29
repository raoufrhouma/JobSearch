import axios from 'axios'
import React, { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'

const candidates = [
  { name: 'Sophie Martin', initials: 'SM', role: 'Développeuse Front-end', email: 'sophie.martin@email.com', date: 'Aujourd’hui', status: 'À étudier', tone: 'rose' },
  { name: 'Thomas Bernard', initials: 'TB', role: 'Chef de projet digital', email: 'thomas.bernard@email.com', date: 'Aujourd’hui', status: 'Entretien', tone: 'blue' },
  { name: 'Inès Laurent', initials: 'IL', role: 'UX / UI Designer', email: 'ines.laurent@email.com', date: 'Hier', status: 'À étudier', tone: 'violet' },
  { name: 'Maxime Petit', initials: 'MP', role: 'Développeur Full-stack', email: 'maxime.petit@email.com', date: '12 juin 2024', status: 'Acceptée', tone: 'green' },
  { name: 'Camille Robert', initials: 'CR', role: 'Chargée de marketing', email: 'camille.robert@email.com', date: '11 juin 2024', status: 'Refusée', tone: 'amber' },
]

const filters = ['Toutes', 'À étudier', 'Entretien', 'Acceptée', 'Refusée']

const statusOptions = [
  { value: 'en_cours', label: 'À étudier', description: 'La candidature doit encore être examinée.', tone: 'rose' },
  { value: 'entretien', label: 'Entretien', description: 'Planifier ou suivre un entretien.', tone: 'blue' },
  { value: 'accepted', label: 'Acceptée', description: 'Le candidat a été retenu.', tone: 'green' },
  { value: 'refused', label: 'Refusée', description: 'La candidature n’est pas retenue.', tone: 'amber' },
]

const getStatusLabel = (status) => statusOptions.find((option) => option.value === status)?.label || status

const getStatusTone = (status) => statusOptions.find((option) => option.value === status)?.tone || 'rose'

const Gestioncandidature = () => {
  const [activeFilter, setActiveFilter] = useState('Toutes')
  const [search, setSearch] = useState('')
  const [listecondidature,setlistecondidature]=useState([])
  const [selectedCandidature, setSelectedCandidature] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState('')
  const [isSavingStatus, setIsSavingStatus] = useState(false)
  const filteredCandidates = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('fr')
    return candidates.filter((candidate) => {
      const matchesStatus = activeFilter === 'Toutes' || candidate.status === activeFilter
      const matchesSearch = !query || `${candidate.name} ${candidate.role} ${candidate.email}`.toLocaleLowerCase('fr').includes(query)
      return matchesStatus && matchesSearch
    })
  }, [activeFilter, search])
  const getallcondidature=async ()=>{
    try {
       const response=await axios.get("http://localhost:3001/candidature")
       setlistecondidature(response.data)

    } catch (error) {
      console.log("failed to login",error)
      
    }
  }
  useEffect(()=>{
    getallcondidature()
  }, [])

  useEffect(() => {
    if (!selectedCandidature) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCandidature(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedCandidature])

  const openStatusModal = (candidature) => {
    setSelectedCandidature(candidature)
    setSelectedStatus(candidature.status)
  }

  const closeStatusModal = () => {
    if (isSavingStatus) return
    setSelectedCandidature(null)
  }

  const updateStatus = async () => {
    if (!selectedCandidature || !selectedStatus) return
    setIsSavingStatus(true)
    try {
      await axios.patch(`http://localhost:3001/candidature/${selectedCandidature.id}`, {
        status: selectedStatus,
      })
      await getallcondidature()
      toast.success('Statut de la candidature mis à jour')
      setSelectedCandidature(null)
    } catch (error) {
      console.log('failed to update candidature status', error)
      toast.error('Impossible de modifier le statut')
    } finally {
      setIsSavingStatus(false)
    }
  }


  return (
    <>
    <section className="candidate-page" aria-labelledby="candidate-page-title">
      <div className="candidate-page__intro">
        <div>
          <div className="candidate-breadcrumb">Recrutement <span>/</span> Candidatures</div>
          <h2 id="candidate-page-title">Gestion des candidatures</h2>
          <p>Suivez et organisez les candidatures reçues pour vos offres.</p>
        </div>
        <div className="candidate-page__updated">
          <span className="updated-indicator" />
          Données actualisées
        </div>
      </div>

      <div className="candidate-stats">
        <article className="candidate-stat">
          <div className="candidate-stat__top">
            <span>Total des candidatures</span>
            <span className="candidate-stat__icon candidate-stat__icon--red" aria-hidden="true">↗</span>
          </div>
          <strong>128</strong>
          <span className="candidate-stat__caption"><b>+12%</b> par rapport au mois dernier</span>
        </article>
        <article className="candidate-stat">
          <div className="candidate-stat__top">
            <span>À étudier</span>
            <span className="candidate-stat__icon candidate-stat__icon--amber" aria-hidden="true">◷</span>
          </div>
          <strong>24</strong>
          <span className="candidate-stat__caption">Candidatures en attente</span>
        </article>
        <article className="candidate-stat">
          <div className="candidate-stat__top">
            <span>Entretiens planifiés</span>
            <span className="candidate-stat__icon candidate-stat__icon--blue" aria-hidden="true">▣</span>
          </div>
          <strong>08</strong>
          <span className="candidate-stat__caption">Au cours des 7 prochains jours</span>
        </article>
      </div>

      <div className="candidate-list-card">
        <div className="candidate-list-card__header">
          <div>
            <h3>Candidats récents</h3>
            <p>Consultez et gérez les candidatures de vos offres.</p>
          </div>
          <label className="candidate-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un candidat"
              aria-label="Rechercher un candidat"
            />
          </label>
        </div>

        <div className="candidate-filters" role="group" aria-label="Filtrer par statut">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`candidate-filter${activeFilter === filter ? ' is-selected' : ''}`}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
              {filter === 'Toutes' && <span>128</span>}
              {filter === 'À étudier' && <span>24</span>}
            </button>
          ))}
        </div>

        <div className="candidate-table-wrap">
          <table className="candidate-table">
            <thead>
              <tr>
                <th scope="col">Candidat</th>
                <th scope="col">Poste</th>
                <th scope="col">cv</th>
                 <th scope="col">Motivation letter</th>
                <th scope="col">Statut</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {listecondidature.map((i) => (
                <tr key={i.id}>
                  <td>
                    <div className="candidate-person">
                      <span className={`candidate-avatar candidate-avatar--${i.tone}`}>{i.initials}</span>
                      <span className="candidate-person__details">
                        <strong>{i.candidat.fullname}</strong>
                        <span>{i.candidat.email}</span>
                      </span>
                    </div>
                  </td>
                  <td className="candidate-role">{i.offer.title}</td>


                  
                  <td className="candidate-date">{i.cv}</td>
                  <td className="candidate-date">{i.motivation_letter}</td>
                  <td>
                    <span className={`candidate-status candidate-status--${getStatusTone(i.status)}`}>
                      {getStatusLabel(i.status)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="candidate-more"
                      type="button"
                      aria-label={`Modifier le statut de ${i.candidat.fullname}`}
                      onClick={() => openStatusModal(i)}
                    >
                      ···
                    </button>
                  </td>
                </tr>
              ))}
              {listecondidature.length === 0 && (
                <tr>
                  <td className="candidate-empty" colSpan="5">Aucune candidature ne correspond à votre recherche.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="candidate-list-card__footer">
          <span>Affichage de <strong>{listecondidature.length}</strong> candidat{listecondidature.length > 1 ? 's' : ''}</span>
          <span className="candidate-list-card__page">Page 1 sur 13</span>
        </div>
      </div>
    </section>
    {selectedCandidature && (
      <div
        className="status-modal__backdrop"
        role="presentation"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeStatusModal()
        }}
      >
        <section
          className="status-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="status-modal-title"
        >
          <header className="status-modal__header">
            <div className="status-modal__heading">
              <span className="status-modal__eyebrow">Gestion du recrutement</span>
              <h2 id="status-modal-title">Modifier le statut</h2>
              <p>
                <strong>{selectedCandidature.candidat.fullname}</strong>
                <span>·</span>
                {selectedCandidature.offer.title}
              </p>
            </div>
            <button
              className="status-modal__close"
              type="button"
              onClick={closeStatusModal}
              aria-label="Fermer la fenêtre"
            >
              ×
            </button>
          </header>

          <div className="status-modal__body">
            <div className="status-modal__current">
              <span>Statut actuel</span>
              <strong className={`candidate-status candidate-status--${getStatusTone(selectedCandidature.status)}`}>
                {getStatusLabel(selectedCandidature.status)}
              </strong>
            </div>

            <fieldset className="status-options">
              <legend>Nouveau statut</legend>
              {statusOptions.map((option) => (
                <label
                  key={option.value}
                  className={`status-option${selectedStatus === option.value ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="candidature-status"
                    value={option.value}
                    checked={selectedStatus === option.value}
                    onChange={(event) => setSelectedStatus(event.target.value)}
                  />
                  <span className={`status-option__dot status-option__dot--${option.tone}`} />
                  <span className="status-option__copy">
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                  <span className="status-option__check" aria-hidden="true">✓</span>
                </label>
              ))}
            </fieldset>
          </div>

          <footer className="status-modal__footer">
            <button
              className="status-modal__cancel"
              type="button"
              onClick={closeStatusModal}
              disabled={isSavingStatus}
            >
              Annuler
            </button>
            <button
              className="status-modal__submit"
              type="button"
              onClick={updateStatus}
              disabled={isSavingStatus || selectedStatus === selectedCandidature.status}
            >
              {isSavingStatus ? 'Enregistrement…' : 'Enregistrer le statut'}
            </button>
          </footer>
        </section>
      </div>
    )}
    </>
  )
}

export default Gestioncandidature
