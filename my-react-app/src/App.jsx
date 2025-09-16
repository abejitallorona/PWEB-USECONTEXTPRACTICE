import { useState } from 'react'
import { NameProvider } from './context/NameContext'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Profile from './components/Profile/Profile'
import ProfileChild from './components/ProfileChild/ProfileChild'
import ProfileGrandChild from './components/ProfileGrandChild/ProfileGrandChild'  

import './App.css'

function App() {
  

  return (
    <>
      <NameProvider>
        <Header />
        <Profile />
        <ProfileChild />
        <ProfileGrandChild /> 
        <Footer />
      </NameProvider>
    </>
  )
}

export default App
