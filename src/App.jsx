import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Navbar from '../components/Navbar'
import Home from '../components/Home'
import About from '../components/About'
import Contact from '../components/Contact'
import Products from '../components/Products'
import Cart from '../components/Cart'
import Error from '../components/Error'
import Fallback from '../components/Fallback'
import Footer from '../components/Footer'
// import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import DisplayProducts from '../components/DisplayProducts'
import { ErrorBoundary } from 'react-error-boundary'

function App() {
 const[cart, setCart]=useState(()=>{
  return JSON.parse(localStorage.getItem('cart')) || [];
 });
 useEffect(()=>{
  localStorage.setItem('cart',JSON.stringify(cart));
 },[cart])
  return (
    <>
     <BrowserRouter>
     <Navbar cart={cart}/>
  
     <Routes>
      <Route path="/home" element={
        <>
        <Home/>
        {/* <Footer/> */}
        </>
      }/>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/products" element={<Products/>}>
      <Route index element={
        <ErrorBoundary fallback={<Fallback/>}>
        <DisplayProducts cart={cart} setCart={setCart}></DisplayProducts>
        </ErrorBoundary>}/>
      <Route path=":categoryname" element={<DisplayProducts cart={cart} setCart={setCart}/>}/>
      </Route>
      <Route path="*" element={<Error/>}/>
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
     </Routes>
        {/* <Footer/> */}
     </BrowserRouter> 
    </>
  )
}

export default App
