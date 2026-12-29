import React, { useEffect, useState } from 'react'
import Navbar from '../Conponents/Navbar'
import Footter from '../Conponents/Footter'
import { Link } from 'react-router-dom'
import axios from 'axios'

function Jobssearch() {

  const[listeoffre,setlisteoffre]=useState([])
  //fonction de consommation 
  const getalloffre=async()=>{
    

    try {
       const response=await axios.get("http://localhost:3001/offer")
       setlisteoffre(response.data)
    } catch (error) {
      console.log("failed to login",error)

     

      
    }
  }

useEffect(()=>{
  getalloffre()
}, [])

const selectOffer = (offer) => {
  localStorage.setItem("selectedOffer", JSON.stringify(offer))
}
  return (
    <div>
<Navbar/>
	<div>
  <section className="inner-banner" style={{backend: '#242c36 url(https://via.placeholder.com/1920x600)no-repeat'}}>
    <div className="container">
      <div className="caption">
        <h2>Get your jobs</h2>
        <p>Get your Popular jobs <span>202 New job</span></p>
      </div>
    </div>
  </section>
  <section className="jobs">
    <div className="container">
      <div className="row heading">
        <h2>Search Your Job</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do</p>
      </div>
      <div className="row top-pad">
        <div className="filter">
          <div className="col-md-2 col-sm-3">
            <p>Search By:</p>
          </div>
          <div className="col-md-10 col-sm-9 pull-right">
            <ul className="filter-list">
              <li>
                <input id="checkbox-1" className="checkbox-custom" name="checkbox-1" type="checkbox" defaultChecked />
                <label htmlFor="checkbox-1" className="part-time checkbox-custom-label">Part Time</label>
              </li>
              <li>
                <input id="checkbox-2" className="checkbox-custom" name="checkbox-2" type="checkbox" />
                <label htmlFor="checkbox-2" className="full-time checkbox-custom-label">Full Time</label>
              </li>
              <li>
                <input id="checkbox-3" className="checkbox-custom" name="checkbox-3" type="checkbox" />
                <label htmlFor="checkbox-3" className="freelancing checkbox-custom-label">Freelancing</label>
              </li>
              <li>
                <input id="checkbox-4" className="checkbox-custom" name="checkbox-4" type="checkbox" />
                <label htmlFor="checkbox-4" className="internship checkbox-custom-label">Internship</label>
              </li>
            </ul>	
          </div>
        </div>
      </div>
      <div className="companies">
        {
          listeoffre.map(i=>(
 <div className="company-list" key={i.id}>
          <div className="row">
            <div className="col-md-2 col-sm-2">
              <div className="company-logo">
                <img src="img/google.png" className="img-responsive" alt />
              </div>
            </div>
            <div className="col-md-8 col-sm-8">
              <div className="company-content">
                <h3>{i.title}</h3>
                <p><span className="company-name"><i className="fa fa-briefcase" />Google</span><span className="company-location"><i className="fa fa-map-marker" /> {i.location}</span><span className="package"><i className="fa fa-money" />$25,000-$50,000</span></p>
              </div>
            </div>
            <div className="col-md-2 col-sm-2">
                <Link to="/Jobdetails" state={{ offer: i }} onClick={() => selectOffer(i)}>
                
                <button type="submit" className="btn view-job" name="View Job">View Job</button>
            </Link>
              
            </div>
          </div>
        </div>
          ))
        }
       
       
      </div>
      <div className="row">
        <input type="button" className="btn brows-btn" defaultValue="Brows All Jobs" />
      </div>
    </div>
  </section>
</div>
<Footter/>


    </div>
  )
}

export default Jobssearch