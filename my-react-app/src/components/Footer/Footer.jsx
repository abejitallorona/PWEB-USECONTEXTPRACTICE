import React from 'react'
import { useContext } from 'react'
import { NameContext } from '../../context/NameContext'
    
const Footer = () => {
  const { name } = useContext(NameContext)

  return (
    <div>
      <h2>You're on the footer, {name}...</h2>
    </div>
  )
}

export default Footer


