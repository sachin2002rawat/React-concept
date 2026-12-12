import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

const Footer = () => {
  const  username=useContext(UserContext)
  return (
    
    <div>
      {username} hai ye to
    </div>
  )
}

export default Footer
