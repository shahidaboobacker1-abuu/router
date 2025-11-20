import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className='nav-bar'>
        <div className='nav-title'My App></div>
<div className='nav-links'>
        <NavLink to='/'>
           Home
        </NavLink>

        <NavLink to='/About'>
            About 
        </NavLink>

        {/* <NavLink to='/Navbar'>
             Navbar
        </NavLink> */}
        
        <NavLink to='/Settings'>
             Settings
        </NavLink>
    </div>
    </nav>
  )
}
