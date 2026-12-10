import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <div>
      <nav>
        <div className='nike'>
            <img src="https://1000logos.net/wp-content/uploads/2021/11/Nike-Logo.jpg" alt="logo" />
        </div>
        <ul>
          <li href="#">Menu</li>
          <li href="#">Location</li>
          <li href="#">About</li>
          <li href="#">Contact</li>
        </ul>

        <button>Login</button>
      </nav>
    </div>
  )
}

export default Navbar
