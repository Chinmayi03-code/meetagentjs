import React from 'react'

export default function WhyChoose(){
  return (
    <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold">Why Choose SmartOffice Core?</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold">Smart AI System</h3>
            <p className="mt-2 text-gray-600">Automatically understands your intent and schedules meetings intelligently.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold">Seamless Collaboration</h3>
            <p className="mt-2 text-gray-600">Integrates smoothly with tools like Google Calendar and Outlook.</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary to-accent text-white p-6 rounded-xl shadow-lg">
        <div className="text-sm uppercase opacity-90">80% Time Saved on Scheduling</div>
        <div className="mt-2 text-xl font-bold">Save hours weekly with automation</div>
        <div className="mt-4 bg-white/30 rounded-full h-3 overflow-hidden">
          <div style={{width: '80%'}} className="h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  )
}
