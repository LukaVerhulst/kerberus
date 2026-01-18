import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'
import NavItem from '../navigation/NavItem'

const Header = () => {
  return (
    <header className="sticky top-0 w-full bg-white shadow z-50">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center">

        {/* LEFT: Logo + Brand */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={assets.kerberus_logo}
            alt="Kerberus logo"
            className="h-10"
          />
          <span className="text-lg font-semibold tracking-wide">
            Kerberus
          </span>
        </Link>

        {/* MIDDLE: Navigation */}
        <nav className="flex-1 flex justify-center gap-8">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/about">Over</NavItem>
          <NavItem to="/board">Praesidium</NavItem>
          <NavItem to="/events">Activiteiten</NavItem>
          <NavItem to="/gallery">Foto's</NavItem>
          <NavItem to="/sponsors">Sponsors</NavItem>
        </nav>

        {/* RIGHT: Contact button */}
        <Link
          to="/contact"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
        >
          Contact
        </Link>

      </div>
    </header>
  )
}

export default Header
