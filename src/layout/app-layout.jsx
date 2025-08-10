import Header from '@/components/header'
import React from 'react'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div className="app-container">
      <main className="container mx-auto px-4 py-8">
        <Header />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
      <hr />
      <footer className="text-center py-8 bg-gradient-to-r from-blue-600 border-t border border-border text-white">
        Made with love by Leart Musolli
      </footer>
    </div>
  )
}

export default AppLayout