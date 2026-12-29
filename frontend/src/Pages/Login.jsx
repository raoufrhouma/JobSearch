import React, { useState } from 'react'
import '../css/Login.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const navigate=useNavigate()
  const handlelogin = async (event) => {
    
    event.preventDefault()
    try {
      //intégration de l'API backend 
      const response = await axios.post("http://localhost:3001/authentification/login", { email, password })
      localStorage.setItem("user", JSON.stringify(response.data.userlogin));

      localStorage.setItem("role", JSON.stringify(response.data.role));
      const role = response.data.role;
      if (role === "recurteur") { 
        navigate("/recurteur/candidatures");
        
      }
else if (role === "candidat") {
          navigate("/jobsearch");
        }
        console.log(response.data.userlogin)
        toast.success("connected succesfully")
        localStorage.setItem("accesstoken",response.data.tokens.accesstoken)
      
    } catch (error) {
      console.log("failed to login", error)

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
          <h2>Build Your Career</h2>
          <p>
            Retrouvez vos candidatures, vos offres et vos messages en un seul
            endroit. Connectez-vous pour continuer.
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
        <div className="auth__card">
          <h1 className="auth__title">Connexion</h1>
          <p className="auth__subtitle">
            Candidat ou recruteur, entrez vos identifiants pour accéder à votre
            espace.
          </p>

          <form className="form">
            <div className="field">
              <label htmlFor="email">Adresse e-mail</label>
              <input value={email} onChange={(event) => setemail(event.target.value)}
                id="email"
                type="email"
                name="email"
                placeholder="nom@exemple.com"

              />
            </div>

            <div className="field">
              <label htmlFor="password">Mot de passe</label>
              <input value={password} onChange={(event) => setpassword(event.target.value)}
                id="password"
                type="password"
                name="password"
                placeholder="Votre mot de passe"
                autoComplete="current-password"
              />
            </div>

            <div className="form__row">
              <label className="check">
                <input type="checkbox" name="remember" />
                Rester connecté
              </label>
              <a href="/forgot-password" className="link">
                Mot de passe oublié ?
              </a>
            </div>

            <button onClick={handlelogin} type="submit" className="btn">
              Se connecter
            </button>
          </form>

          <p className="auth__switch">
            Pas encore de compte ?{' '}
            <a href="/register" className="link">
              Créer un compte
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Login