import React from 'react'
import Navbar from '../components/Navbar'
import Services from './services'
import Footer from '../components/Footer'

function page() {
  return (
    <div>
      <Navbar />
      <Services />
      <Footer />
    </div>
  )
}

export default page