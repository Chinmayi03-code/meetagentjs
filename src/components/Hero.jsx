import React from 'react'

export default function Hero(){
  return (
    <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Schedule Meetings in Natural Language</h1>
        <p className="mt-4 text-gray-600 max-w-xl">Transform your meeting scheduling with AI. Just type what you need, and SmartOffice Core handles the rest — from approvals to calendar sync.</p>

        <div className="mt-6 flex items-center space-x-4">
          <button className="bg-gradient-to-r from-primary to-accent text-white px-6 py-3 rounded-full shadow">Get Started</button>
          <button className="px-6 py-3 rounded-full border border-gray-300">View Dashboard</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="h-64 bg-gradient-to-br from-purple-100 to-pink-50 rounded-lg flex items-center justify-center text-gray-500">Illustration / screenshot placeholder</div>
      </div>
    </section>
  )
}
