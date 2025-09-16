import React from 'react'
import { useContext } from 'react'
import { NameContext } from '../../context/NameContext'

function Profile() {
  const { name } = useContext(NameContext)

  return (
    <div>
      <h4>this is the profile of {name}</h4>
      
    </div>
  )
}

export default Profile
