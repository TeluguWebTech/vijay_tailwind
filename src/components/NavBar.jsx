import React from 'react'
import { FaAccusoft } from "react-icons/fa"
import { GoBell } from "react-icons/go"

const NavBar = () => {
  return (
    <nav className="fixed top-0 z-20 w-full h-16 bg-white border-b border-gray-200 flex items-center">
      <div className="max-w-screen-xl w-full mx-auto flex items-center justify-between px-4">

        {/* Logo */}
        <a href="https://www.bigbasket.com/" className="flex items-center">
          <img src="./bblogo.png" className="h-7" alt="logo" />
        </a>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2">
          <FaAccusoft className="text-gray-500" />
          <input
            type="text"
            className="w-[300px] h-9 px-3 border rounded text-sm focus:ring-1 focus:ring-green-500"
            placeholder="Search for products"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <GoBell className="text-xl" />

          {/* HOME LINK */}
          <a
            href="#"
            className="text-sm font-medium text-black hover:text-green-600"
          >
            Home
          </a>

          <a href="#" className="text-sm font-medium">
            Delivery in 10 mins
          </a>

          <button className="bg-black text-white px-4 py-1.5 rounded text-sm">
            Login / Sign in
          </button>

          <img src="./cart.jpg" className="h-6" alt="cart" />
        </div>
      </div>
    </nav>
  )
}

export default NavBar
