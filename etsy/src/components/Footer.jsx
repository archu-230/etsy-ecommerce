
import React from 'react'
import logo5 from '../images/logo5.jpg'
import logo4 from '../images/logo4.png'
import "./Footer.css"

const Footer = () => {
  return (
    <div>

      <div  className="py-3 text-center" id='ftt'>
        <div className="d-flex align-items-center justify-content-center gap-2">
          <img src={logo4} alt="" style={{height:'70px'}} className='logo'/>
          <a href="#" className="fw-bold" id='ftt'>Etsy is powered by 100% renewable electricity.</a>
        </div>
      </div>

     
      <div  className="py-5" id='ft'>
        <div className="container">
          <div className="row gy-4">
            <div className="col-12 col-md-3 d-flex flex-column align-items-center  gap-3">
              <img src={logo5} alt="Etsy"className='logo' style={{height:'80px', borderRadius:'12px'}}/>
              <button className="btn btn-primary rounded-pill px-4">Download the Etsy App</button>
            </div>
            <div className="col-12 col-md-9">
              <div className="row gy-4 text-center text-md-start">
                <div className="col-12 col-md-3">
                  <ul className="shop">
                    <li className="fw-bold mb-2">Shop</li>
                    <li>Gift Cards</li>
                    <li>Etsy Registry</li>
                    <li>Sitemap</li>
                    <li>Etsy Blog</li>
                    <li>Etsy United Kingdom</li>
                    <li>Etsy Germany</li>
                    <li>Etsy Canada</li>
                  </ul>
                </div>
                <div className="col-12 col-md-3">
                  <ul className="shop">
                    <li className="fw-bold mb-2">Sell</li>
                    <li>Sell on Etsy</li>
                    <li>Teams</li>
                    <li>Forums</li>
                    <li>Affiliates & Creators</li>
                  </ul>
                </div>
                <div className="col-12 col-md-3">
                  <ul className="shop ">
                    <li className="fw-bold mb-2">About</li>
                    <li>Etsy, Inc.</li>
                    <li>Policies</li>
                    <li>Investors</li>
                    <li>Careers</li>
                    <li>Press</li>
                    <li>Impact</li>
                    <li>Legal Imprint</li>
                  </ul>
                </div>
                <div className="col-12 col-md-3">
                  <ul className="shop ">
                    <li className="fw-bold mb-2">Help</li>
                    <li>Help Centre</li>
                    <li>Privacy Settings</li>
                  </ul>
                
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
    

    </div>
  )
}

export default Footer