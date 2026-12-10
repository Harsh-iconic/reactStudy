import React from 'react'

import './Navbar.css'
const Navbar = () => {
  return (
    <nav>
      <div className='momo'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXjRXi5BKeUF1ikiyu4sA9ck4PgAY7-ZA_J4Uirxgnfw&s=10" alt="momo" />
      </div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar
