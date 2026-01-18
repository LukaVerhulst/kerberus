import { NavLink } from 'react-router-dom'

const NavItem = ({ to, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative text-sm font-medium transition-colors
         ${isActive ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`
      }
    >
      {({ isActive }) => (
        <>
          {children}
          <span
            className={`absolute left-0 -bottom-1 h-0.5 w-full bg-blue-600
              transition-transform origin-center
              ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
          />
        </>
      )}
    </NavLink>
  )
}

export default NavItem
