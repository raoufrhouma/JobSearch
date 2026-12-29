import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../Conponents/Sidebar'
import Topbar from '../../Conponents/Topbar'
import './Layout.css'

const Layout = () => {
  return (
    <div className="recruiter-app">
      <Sidebar />
      <div className="recruiter-main">
        <Topbar />
        <main className="recruiter-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
