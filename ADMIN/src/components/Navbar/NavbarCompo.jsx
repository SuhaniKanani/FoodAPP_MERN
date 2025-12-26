import React from 'react'
import './NavbarCss.css'
import {assets} from "../../assets/assets"

const NavbarCompo = () => {
  return (
    <div className='navbar'>
        <img src={assets.logo} alt="" className="logo" />
        <img src={assets.profile_image} alt="" className='profile' />
      
    </div>
  )
}

export default NavbarCompo
