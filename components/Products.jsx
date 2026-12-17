
import React from 'react'
import Data from './Data'
import { Link, Outlet } from 'react-router-dom'
import './Products.css'

function Products() {
  return (
    <div className="products-page">
       <div className="products-heading">
        <h1>Our Delicious Collection 🧁</h1>
        <p>Freshly baked with love, just for you!</p>
        <div className="heading-line"></div>
      </div>
      <ul className='category'>
        <li><Link to="cake" className="navlink">Cakes</Link></li>
        <li><Link to="cookie" className="navlink">Cookies</Link></li>
        <li><Link to="Bread" className="navlink">Breads</Link></li>
        <li><Link to="pastrie" className="navlink">Pastries</Link></li>
      </ul>

      <Outlet />

    </div>
  )
}

export default Products
