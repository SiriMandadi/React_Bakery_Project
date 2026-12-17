
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './Home.css'
import Bakery from '../src/assets/b1.jpeg'

function Home() {
  return (
    <div className="bake">

      <div className="con">

        <span className="welcome-tag">
          ✨ WELCOME TO SWEETBLISS
        </span>

        <h1>Where Every Bite</h1>
        <h1>Feels Like <span>Home.</span></h1>

        <p>
          Welcome to our bakery, where every treat is made
          with love, using quality ingredients to create
          fresh and delicious moments.
        </p>

        <div className="home-buttons">
          <button className="bu">Order Now →</button>
          <button className="explore-btn">Explore More</button>
        </div>

        <div className="home-features">
          <div>
            <span>🎂</span>
            <p>Freshly Baked</p>
          </div>

          <div>
            <span>❤️</span>
            <p>Made with Love</p>
          </div>

          <div>
            <span>✨</span>
            <p>Quality Treats</p>
          </div>
        </div>

      </div>

      <div className="image-section">

        <div className="image-bg"></div>

        <img
          className="bimg"
          src={Bakery}
          alt="SweetBliss Bakery Cake"
        />

        <div className="fresh-badge">
          <span>🧁</span>
          <div>
            <strong>Fresh & Delicious</strong>
            <small>Baked with love!</small>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Home
