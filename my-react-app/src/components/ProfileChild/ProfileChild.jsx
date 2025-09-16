import React from 'react'
import { useContext } from 'react'
import { NameContext } from '../../context/NameContext'

function ProfileChild() {
  const { name } = useContext(NameContext)

  return (
    <div>
      <p>this is the profile child of the profile of {name}</p>
    </div>
  )
}

export default ProfileChild
