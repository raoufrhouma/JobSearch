import './App.css';
import Home from './Pages/Home';
import Jobssearch from './Pages/Jobssearch';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from './Pages/Login';
import Register from './Pages/Register';
import Jobdetails from './Pages/Jobdetails';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './Pages/Recurteur/Layout';
import Gestioncandidature from './Pages/Recurteur/Gestioncandidature';
import Gestionoffer from './Pages/Recurteur/Gestionoffer';

function App() {
  return (
   <div>
    <BrowserRouter>
    <ToastContainer position='top-right' autoClose={3000}/>
    <Routes>
    
<Route path='/' element={<Home/>}/>
<Route path='/jobsearch' element={<Jobssearch/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/Register' element={<Register/>}/>
<Route path='/Jobdetails' element={<Jobdetails/>}/>
<Route path='/recurteur' element={<Layout />}>
  <Route path="candidatures" element={<Gestioncandidature />} />
  <Route path="offres" element={<Gestionoffer />} />
</Route>

    </Routes>
    </BrowserRouter>
    
  
   </div>
  );
}

export default App;
