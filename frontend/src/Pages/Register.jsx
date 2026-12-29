import React, { useState } from 'react'
import '../css/Login.css'
import '../css/Register.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const Register = () => {
  // Rôle choisi (synchronisé avec les radios utilisées par le CSS)
  const [role, setrole] = useState("candidat")

  // Champs communs
  const [fullname, setfullname] = useState("")
  const [email, setemail] = useState("")
  const [adresse, setadresse] = useState("")
  const [password, setpassword] = useState("")

  // Champs candidat
  const [experience, setexperience] = useState("")

  // Champs recruteur
  const [company, setcompany] = useState("")
  const [website, setwebsite] = useState("")

  const handleregister = async (event) => {
    event.preventDefault()
    try {
      // JSON simple
      let url = ""
      let data = { fullname, email, adresse, password }

      if (role === "candidat") {
        url = "http://localhost:3001/authentification/registrecondidat"
        data = { ...data, experience }
      } else {
        url = "http://localhost:3001/authentification/registrerecurteur"
        data = { ...data, company, website }
      }

      //intégration de l'API backend
      const response = await axios.post(url, data)
      toast.success("account created successfully")
    } catch (error) {
      console.log("failed to register", error)
      toast.error(error.response?.data?.message || "failed to register")
    }
  }

  return (
    <div className="auth">
      {/* Panneau visuel */}
      <aside className="auth__visual">
        <a href="/" className="auth__brand">
          <span>Jober</span> Desk
        </a>

        <div className="auth__pitch">
          <h2>Rejoignez Jober Desk</h2>
          <p>
            Candidat à la recherche d'une opportunité ou recruteur à la
            recherche du bon profil : créez votre compte en quelques minutes.
          </p>
        </div>

        <ul className="auth__stats">
          <li>
            <strong>2 500+</strong>
            <span>offres d'emploi</span>
          </li>
          <li>
            <strong>800+</strong>
            <span>entreprises</span>
          </li>
          <li>
            <strong>12 000+</strong>
            <span>candidats</span>
          </li>
        </ul>
      </aside>

      {/* Panneau formulaire */}
      <main className="auth__panel">
        <div className="auth__card auth__card--wide">
          <h1 className="auth__title">Créer un compte</h1>
          <p className="auth__subtitle">
            Choisissez votre profil, puis complétez vos informations.
          </p>

          {/* Interrupteur CSS : les radios doivent rester frères de .role-switch et du form */}
          <input
            type="radio"
            name="role"
            id="role-candidat"
            value="candidat"
            className="role-input"
            defaultChecked
            onChange={() => setrole("candidat")}
          />
          <input
            type="radio"
            name="role"
            id="role-recruteur"
            value="recruteur"
            className="role-input"
            onChange={() => setrole("recruteur")}
          />

          <div className="role-switch">
            <label htmlFor="role-candidat">
              Candidat
              <small>Je cherche un emploi</small>
            </label>
            <label htmlFor="role-recruteur">
              Recruteur
              <small>Je publie des offres</small>
            </label>
          </div>

          <form className="form" onSubmit={handleregister}>
            {/* Champs communs (hérités de User) */}
            <div className="field">
              <label htmlFor="fullname">Nom complet</label>
              <input
                value={fullname}
                onChange={(event) => setfullname(event.target.value)}
                id="fullname"
                type="text"
                name="fullname"
                placeholder="Prénom et nom"
                minLength={2}
                autoComplete="name"
                required
              />
            </div>

            <div className="form__grid">
              <div className="field">
                <label htmlFor="email">Adresse e-mail</label>
                <input
                  value={email}
                  onChange={(event) => setemail(event.target.value)}
                  id="email"
                  type="email"
                  name="email"
                  placeholder="nom@exemple.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="adresse">Adresse</label>
                <input
                  value={adresse}
                  onChange={(event) => setadresse(event.target.value)}
                  id="adresse"
                  type="text"
                  name="adresse"
                  placeholder="Ville, pays"
                  autoComplete="street-address"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="password">Mot de passe</label>
              <input
                value={password}
                onChange={(event) => setpassword(event.target.value)}
                id="password"
                type="password"
                name="password"
                placeholder="10 caractères minimum"
                minLength={10}
                autoComplete="new-password"
                required
              />
              <span className="field__hint">Au moins 10 caractères.</span>
            </div>

            {/* Champs spécifiques au candidat */}
            <div className="fields fields--candidat">
              <p className="fields__title">Votre profil</p>

              <div className="field">
                <label htmlFor="experience">Expérience</label>
                <select
                  id="experience"
                  name="experience"
                  value={experience}
                  onChange={(event) => setexperience(event.target.value)}
                >
                  <option value="" disabled>
                    Sélectionnez votre niveau
                  </option>
                  <option value="debutant">Débutant (moins d'un an)</option>
                  <option value="1-3">1 à 3 ans</option>
                  <option value="3-5">3 à 5 ans</option>
                  <option value="5+">Plus de 5 ans</option>
                </select>
              </div>
            </div>

            {/* Champs spécifiques au recruteur */}
            <div className="fields fields--recruteur">
              <p className="fields__title">Votre entreprise</p>

              <div className="field">
                <label htmlFor="company">Nom de l'entreprise</label>
                <input
                  value={company}
                  onChange={(event) => setcompany(event.target.value)}
                  id="company"
                  type="text"
                  name="company"
                  placeholder="Ex. Acme Technologies"
                />
              </div>

              <div className="field">
                <label htmlFor="website">Site web</label>
                <input
                  value={website}
                  onChange={(event) => setwebsite(event.target.value)}
                  id="website"
                  type="url"
                  name="website"
                  placeholder="https://www.exemple.com"
                />
              </div>
            </div>

            <button type="submit" className="btn">
              Créer mon compte
            </button>
          </form>

          <p className="auth__switch">
            Vous avez déjà un compte ?{' '}
            <a href="/login" className="link">
              Se connecter
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Register