import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Error.css'
function Error() {
  const navigate=useNavigate();
  return (
    <div>
      <h3>404 page not found</h3>
      
      <button onClick={()=>{navigate("/home")}}>Goback</button>
      </div>
  )
}

export default Error