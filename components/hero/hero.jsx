import React from 'react'
import './hero.css'
import Navbar from '../navBar/navBar'

const Hero = () => {
    return (

        <div className="hero">
                    <Navbar/>
            <video autoPlay muted loop className="heroVideo">
                <source src="/hero-back.mp4" type="video/mp4" />
            </video>
            <div className="heroinnercontainer">

            <h1>Mughal Composing Gallery & Printing House</h1>

            <p>Transform your ideas into high-quality prints, designs, and promotional materials. From notes composing and document formatting to flex printing, school cards, mug printing, and stationery solutions, Mughal Composing House delivers precision, creativity, and reliability for students, schools, businesses, and individuals.
            </p>
            
            <ul>
                <li>Fast Service</li>
                <li>Premium Quality</li>
                <li>Affordable Prices</li>
            </ul>
            </div>
        </div>
    )
}

export default Hero
