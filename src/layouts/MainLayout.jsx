import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../assets/components/common/Navbar'
import Footer from '../assets/components/common/Footer'

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
