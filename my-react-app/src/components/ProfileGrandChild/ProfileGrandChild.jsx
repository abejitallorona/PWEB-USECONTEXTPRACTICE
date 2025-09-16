import React from 'react'
import { useContext } from 'react'
import { NameContext } from '../../context/NameContext'

function ProfileGrandChild() {
  const { name } = useContext(NameContext)

  return (
    <div>
      <p>this is the profile grandchild of the profilechild of the profile of {name}</p>
    </div>
  )
}

export default ProfileGrandChild