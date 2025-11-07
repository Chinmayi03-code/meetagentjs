import React from 'react'

export default function Header({ activePage = 'home', setActivePage = () => {} }){
  const Link = ({name}) => {
    const active = activePage === name.toLowerCase()
    return (
      <button onClick={() => setActivePage(name.toLowerCase())} className={`py-1 px-2 ${active ? 'text-primary font-semibold' : 'text-gray-600 hover:text-gray-900'}`}>
        {name}
      </button>
    )
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-semibold text-primary">SmartOffice Core</div>
        <nav className="hidden md:flex items-center space-x-6">
          <Link name="Home" />
          <Link name="Schedule" />
          <Link name="Dashboard" />
          <button onClick={() => setActivePage('schedule')} className="ml-4 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full shadow">Get Started</button>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setActivePage('schedule')} className="bg-primary text-white px-3 py-2 rounded-md">Get Started</button>
        </div>
      </div>
    </header>
  )
}
