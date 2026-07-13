import { useState } from 'react'
import './App.css'
import Hero from '../components/hero/hero'
import Navbar from '../components/navBar/navBar'
import About from '../components/about/about'
import OurServices from '../components/our_services/ourServices'
import Experience from '../components/experience/experience'
import Work from '../components/work/work'
import Footer from '../components/footer/footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <Hero />
        <About />
        <OurServices />
        <Experience />
        <Work />
        <Footer />
      </main>
    </>
  )
}

export default App
