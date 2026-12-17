import React, { useState } from 'react'
import {Link, useNavigate} from 'react-router-dom'
import logo from '../src/assets/logo.jpg'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './Navbar.css'

function Navbar({cart}) {
  const navigate=useNavigate();
    function display(){
    let n=document.getElementById("name").value;
    navigate(`/products?search=${n}`)
   

  }
  
  
  
  return (
    <>
    <nav className='nav'>
       
       <div className='brand'>
        <img src={logo} alt="SweetBliss Bakery" className='logo' />
      </div>
    <ul className='p'>
        <li><Link  to="/home" className='li'>Home</Link></li>
        <li><Link to="/about"className='li'>About</Link></li>
        <li><Link  to="/contact" className='li'>Contact</Link></li>
        <li><Link  to="/products" className='li'>Products</Link></li>
        <li>
  <Link to="/cart" className="cart-icon">
    <i className="fa-solid fa-cart-shopping"></i>
    <span>{cart.length}</span>
  </Link>
</li>
<div className="search-container">
        <li><label htmlFor="" name="search"></label></li>
        <li><input type="text" id="name" placeholder="Search delicious treats..."></input></li>
        <li><button onClick={display} >Search</button></li>
      </div>
        
    </ul>
    </nav>
    </>
  )
}

export default Navbar