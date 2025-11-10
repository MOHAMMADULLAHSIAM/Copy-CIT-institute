import React from 'react'
import NavBar from './Components/NavBar'
import Header from './Components/Header'
import { Outlet } from 'react-router'

const RouteLayOut = () => {
  return (
    <div>
        <Header/>
      <NavBar/>
      <Outlet/>
    </div>
  )
}

export default RouteLayOut
