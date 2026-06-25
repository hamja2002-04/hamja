import React from 'react'
import './Nav.css'
import img from "../assets/img1.png"
const Nav = () => {
  return (
    <div>
        <main id='nav'>
          <nav id='sub-nav'>
            <div>
              <img src={img} height="100px" alt="" />
            </div>
            <ol>
              <li>Premium plans</li>
              <li>Support</li>
              <li>Downlode</li>
              <li>|</li>
              <li>Sing up</li>
              <li>Login</li>
            </ol>
          </nav>
        </main>
    </div>
  )
}

export default Nav