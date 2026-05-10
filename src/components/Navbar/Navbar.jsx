import './Navbar.css'
import {
  FaShoppingCart,
  FaSearch,
  FaMoon,
  FaSun,
  FaMapMarkerAlt
} from 'react-icons/fa'

import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'

const Navbar = ({ search, setSearch, setCartOpen }) => {
  const { cart, darkMode, setDarkMode } = useContext(CartContext)

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          amazon
        </div>

        <div className="location">
          <FaMapMarkerAlt />

          <div>
            <span>Deliver to</span>
            <h4>South Africa</h4>
          </div>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search Amazon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>
            <FaSearch />
          </button>
        </div>

        <div className="nav-links">
          <div>
            <span>Hello, Sign in</span>
            <h4>Account & Lists</h4>
          </div>

          <div>
            <span>Returns</span>
            <h4>& Orders</h4>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <div
            className="cart"
            onClick={() => setCartOpen(true)}
          >
            <FaShoppingCart />
            <span>{totalItems}</span>
          </div>
        </div>
      </nav>

      <div className="subnav">
        <p>All</p>
        <p>Today's Deals</p>
        <p>Customer Service</p>
        <p>Registry</p>
        <p>Gift Cards</p>
        <p>Sell</p>
      </div>
    </>
  )
}

export default Navbar