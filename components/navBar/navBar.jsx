import React from 'react'
import './navBar.css'
const Navbar = () => {
    return (

            <nav className='topnav'>
                <div className="name">Mughal Composing</div>
                <div className="menuIcon">
                <img src="/menu-white.png" alt="" />
                </div>
                <div className="contactNum">
                    <p>Contact Us</p>
                    <div>+92499799055</div>
                </div>

            </nav>
    )
}

export default Navbar
