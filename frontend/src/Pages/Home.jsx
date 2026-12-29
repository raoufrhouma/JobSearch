import React from 'react'
import Navbar from '../Conponents/Navbar'
import Banner from '../Conponents/Banner'
import Serveses from '../Conponents/Serveses'
import Popular_jobs from '../Conponents/Popular_jobs'
import News_letter from '../Conponents/News_letter'
import Footter from '../Conponents/Footter'

const Home = () => {
  return (
    <div>
<Navbar/>
<Banner/>
<Serveses/>
<Popular_jobs/>
<News_letter/>
<Footter/>
      
    </div>
  )
}

export default Home