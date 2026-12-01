import React from 'react'
import Navbar from '../components/Navbar'
import About from './about'
import Footer from '../components/Footer'

function page() {
  return (
    <div>
      <Navbar />
      <About />
      <Footer />
    </div>
  )
}

export default page