import React, { useEffect, useState } from 'react'
import './Jobdetails.css'
import axios from 'axios'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

const Jobdetails = () => {
  const location = useLocation()
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false)
const [offer, setOffer] = useState(() => {
  if (location.state?.offer) return location.state.offer

  try {
    return JSON.parse(localStorage.getItem("selectedOffer"))
  } catch {
    return null
  }
})
const [cv, setCv] = useState(null)
const [motivationLetter, setMotivationLetter] = useState('')
const userconnected = JSON.parse(localStorage.getItem("user"));
const candidat = userconnected.id;
  useEffect(() => {
    if (location.state?.offer) {
      setOffer(location.state.offer)
      localStorage.setItem("selectedOffer", JSON.stringify(location.state.offer))
    }
  }, [location.state])
  useEffect(() => {
    if (!isApplicationModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsApplicationModalOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isApplicationModalOpen])
const createcondidature=async()=>{
  try {
    const accesstoken = localStorage.getItem("accesstoken");
    const formData = new FormData();
  
    formData.append('offer', offer?.id);
    console.log("offer id:", offer?.id);
    formData.append('candidat',candidat);
    console.log("candidat id:", candidat);
    formData.append('cv',cv);
    formData.append('motivation_letter',motivationLetter);
    const response=await axios.post("http://localhost:3001/candidature",formData,{
      headers: {
        'Authorization': `Bearer ${accesstoken}`
      }
    })
    toast.success("Candidature envoyée avec succès")
  } catch (error) {
    console.log("failed to login",error)
    toast.error("Erreur lors de l'envoi de la candidature") 
  }
}

  return (
   <div>
  <section className="inner-banner" style={{backend: '#242c36 url(https://via.placeholder.com/1920x600)no-repeat'}}>
    <div className="container">
      <div className="caption">
        <h2>Get your jobs</h2>
        <p>Get your Popular jobs <span>202 New job</span></p>
      </div>
    </div>
  </section>
  <section className="profile-detail">
    <div className="container">
      <div className="col-md-12">
        <div className="row">
          <div className="basic-information">
            <div className="col-md-3 col-sm-3">
              <img src="img/microsoft.png" alt className="img-responsive" />
            </div>
            <div className="col-md-9 col-sm-9">
              <div className="profile-content">
                <h2>{offer?.title || 'Offre non disponible'}<span>Offre d’emploi</span></h2>
                <p>Now Hiring(102)</p>
                <ul className="information">
                  <li><span>Address:</span>{offer?.location || 'Non renseignée'}</li>
                  <li><span>Website:</span>Google.com</li>
                  <li><span>Employee:</span>50,000 - 70,000 employer</li>
                  <li><span>Mail:</span>info@google.com</li>
                  <li><span>From:</span>1998</li>
                </ul>
              </div>
            </div>
            <ul className="social">
              <li><a href className="facebook"><i className="fa fa-facebook" />Facebook</a></li>
              <li><a href className="google"><i className="fa fa-google-plus" />Google Plus</a></li>
              <li><a href className="twitter"><i className="fa fa-twitter" />Twitter</a></li>
              <li><a href className="linkedin"><i className="fa fa-linkedin" />Linked In</a></li>
              <li><a href className="instagram"><i className="fa fa-instagram" />Instagram</a></li>
            </ul>
            <div className="job-apply-actions">
              <div>
                <strong>Ce poste vous intéresse ?</strong>
                <span>Envoyez votre candidature en quelques minutes.</span>
              </div>
              <button type="button" onClick={() => setIsApplicationModalOpen(true)}>
                Postuler maintenant <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="panel panel-default">
              <div className="panel-heading">
                <i className="fa fa-user fa-fw" /> About Microsoft
              </div>
              {/* /.panel-heading */}
              <div className="panel-body">
                <p>{offer?.description || 'Aucune description disponible pour cette offre.'}</p>	
              </div>
            </div>
            <div className="panel panel-default">
              <div className="panel-heading">
                <i className="fa fa-leaf fa-fw" /> Responsibilities:
              </div>
              {/* /.panel-heading */}
              <div className="panel-body">
                <p>Rapid growth since incorporation has triggered a chain of products, acquisitions and partnerships beyond Google's core search engine (Google Search).</p>	
                <ul>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                </ul>
              </div>
            </div>
            <div className="panel panel-default">
              <div className="panel-heading">
                <i className="fa fa-coffee fa-fw" /> Minimum qualifications:
              </div>
              {/* /.panel-heading */}
              <div className="panel-body">
                <p>Rapid growth since incorporation has triggered a chain of products.</p>	
                <ul>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                </ul>
              </div>
            </div>
            <div className="panel panel-default">
              <div className="panel-heading">
                <i className="fa fa-graduation-cap fa-fw" /> Preferred qualifications:
              </div>
              {/* /.panel-heading */}
              <div className="panel-body">
                <ul>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software testing in a Web Applications/Mobile environment.</li>
                  <li>Software testing in a Web Applications environment.</li>
                  <li>Translate designs into responsive web interfaces</li>
                  <li>Software Test Plans from Business Requirement Specifications for test engineering group.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                  <li>Run production tests as part of software implementation; Create, deliver and support test plans for testing group to execute.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {isApplicationModalOpen && (
    <div className="application-modal__backdrop">
      <section
        className="application-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
      >
        <header className="application-modal__header">
          <div className="application-modal__heading">
            <span className="application-modal__eyebrow">Votre prochaine étape</span>
            <h2 id="application-modal-title">Postuler à cette offre</h2>
            <p>{offer?.title || 'Offre'} <span>·</span> {offer?.location || 'Lieu non renseigné'}</p>
          </div>
          <button
            className="application-modal__close"
            type="button"
            onClick={() => setIsApplicationModalOpen(false)}
            aria-label="Fermer la fenêtre"
          >
            ×
          </button>
        </header>

        <div className="application-modal__progress">
          <span />
        </div>

        <form className="application-form">
          <div className="application-form__intro">
            <h3>Vos informations</h3>
            <p>Les champs marqués d’un <b>*</b> sont obligatoires.</p>
          </div>

          <div className="application-form__grid">
      
            <label className="application-field application-field--full">
              <span>Votre CV <b>*</b></span>
              <span className="application-upload">
                <span className="application-upload__icon" aria-hidden="true">↑</span>
                <span className="application-upload__copy">
                  <strong>Choisir un fichier</strong> ou le déposer ici
                  <small>PDF, DOC ou DOCX · 5 Mo maximum</small>
                </span>
                <input type="file" name="cv" accept=".pdf,.doc,.docx" required aria-label="Choisir votre CV" onChange={(e) => setCv(e.target.files[0])} />
              </span>
            </label>
            <label className="application-field application-field--full">
              <span>Message de motivation <small>Facultatif</small></span>
              <textarea name="motivation" rows="3" placeholder="Quelques mots pour présenter votre motivation…" value={motivationLetter} onChange={(e) => setMotivationLetter(e.target.value)} />
            </label>
          </div>

          <p className="application-form__privacy">
            <span aria-hidden="true">▣</span>
            Vos informations seront transmises uniquement à l'équipe de recrutement.
          </p>

          <footer className="application-modal__footer">
            <button
              className="application-modal__cancel"
              type="button"
              onClick={() => setIsApplicationModalOpen(false)}
            >
              Annuler
            </button>
            <button className="application-modal__submit" type="button" onClick={createcondidature}>
              Envoyer ma candidature <span aria-hidden="true">→</span>
            </button>
          </footer>
        </form>
      </section>
    </div>
  )}
</div>

  )
}

export default Jobdetails