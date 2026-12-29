import axios from 'axios';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const Navbar = () => {
  const userconnected = JSON.parse(localStorage.getItem("user"));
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
   <div>
  {/* Navigation Start  */}
  <nav className="navbar navbar-default navbar-sticky bootsnav">
    <div className="container">      
      {/* Start Header Navigation */}
      <div className="navbar-header">
        <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
          <i className="fa fa-bars" />
        </button>
        <  Link to="/"className="navbar-brand" ><img src="img/logo.png" className="logo" alt /></Link>
      </div>
      {/* End Header Navigation */}
      {/* Collect the nav links, forms, and other content for toggling */}
      <div className="collapse navbar-collapse" id="navbar-menu">
        <ul className="nav navbar-nav navbar-right" data-in="fadeInDown" data-out="fadeOutUp">
          <li><a href="index.html">Home</a></li> 
          {userconnected? (<button onClick={handlelogaout}>logout</button>):(<>  <li><Link to ="/Login">Login</Link></li>
          <li><Link to ="/Register">Register</Link></li> 
          </>)}
         
           <li><Link to="/jobsearch">Job search</Link></li> 
           
         
        </ul>
      </div>{/* /.navbar-collapse */}
    </div>   
  </nav>
  {/* Navigation End  */}
</div>

  )
}

export default Navbar