import React from 'react'
import { MessageCircle, Zap, Calendar } from 'lucide-react'

const features = [
  {title: 'Natural Language', desc: 'Just type your meeting request in plain English.', icon: <MessageCircle />},
  {title: 'Auto-Approval', desc: 'Smart automation for faster approvals.', icon: <Zap />},
  {title: 'Calendar Sync', desc: 'Automatically integrates with Google Calendar.', icon: <Calendar />},
]

export default function Features(){
  return (
    <section className="mt-16">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Powerful Features</h2>
        <p className="mt-2 text-gray-600">Everything you need to manage meetings efficiently and effortlessly.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-primary w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10">{f.icon}</div>
            <h3 className="mt-4 font-semibold">{f.title}</h3>
            <p className="mt-2 text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
