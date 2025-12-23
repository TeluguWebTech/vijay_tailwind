import React from 'react'
import NavBar from './components/NavBar'
import HeroSection from './HeroSection'
import TailSection from './components/TailSection'
import ProductComponent from './components/ProductComponent'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import SingleComponent from './components/SingleComponent'


const App = () => {
  return (
    <div>
     <Routes>
      <Route path='/' element = {<LandingPage />}  />
      <Route path='/single-component/:id' element = {<SingleComponent />} />
     </Routes>

    </div>
  )
}

export default App
