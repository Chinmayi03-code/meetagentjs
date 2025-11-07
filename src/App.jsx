import React from 'react'
import React, {useState} from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import WhyChoose from './components/WhyChoose'
import Footer from './components/Footer'
import Schedule from './components/Schedule'

export default function App() {
  const [page, setPage] = useState('schedule') // default to schedule page per user request

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header activePage={page} setActivePage={setPage} />
      <main className="max-w-7xl mx-auto px-6 py-12">
        {page === 'home' && (
          <>
            <Hero />
            <Features />
            <WhyChoose />
          </>
        )}

        {page === 'schedule' && (
          <Schedule />
        )}

        {page === 'dashboard' && (
          <div className="py-12 text-center">
            <h2 className="text-2xl font-bold">Dashboard (placeholder)</h2>
            <p className="mt-2 text-gray-600">This is a placeholder for the dashboard page.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
