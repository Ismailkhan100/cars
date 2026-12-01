import React from 'react'
import Navbar from '../components/Navbar'
import Gallery from './gallery'
import Footer from '../components/Footer'

function page() {
  return (
    <div>
      <Navbar />
      <Gallery />
      <Footer />
    </div>
  )
}

export default page