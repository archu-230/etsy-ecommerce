import React from 'react'
import "./Home.css"
import h1 from '../images/h1.avif'
import h2 from '../images/h2.avif'
import h3 from '../images/h3.avif'
import h4 from '../images/h4.avif'
import h5 from '../images/h5.avif'
import h6 from '../images/h6.avif'
import h7 from '../images/h7.avif'
import h8 from '../images/h8.avif'
import h9 from '../images/h9.avif'
import h10 from '../images/h10.avif'
import h11 from '../images/h11.avif'
import h12 from '../images/h12.avif'
import h13 from '../images/h13.avif'
import h14 from '../images/h14.avif'
import h15 from '../images/h15.avif'
import h16 from '../images/h16.avif'
import h17 from '../images/h17.avif'
import h18 from '../images/h18.avif'

import Hom from '../products/Hom'
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import { useDispatch, useSelector } from "react-redux"
import { useState, useEffect } from 'react'
const Home = ({ searchTerm }) => {

  const cartProducts = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const addCart = (item) => dispatch(addToCart(item));
  const deleteCart = (item) => dispatch(deleteFromCart(item));

  const [chickenwings, setchickenwings] = useState([])


  const filteredChickenwings = chickenwings.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetch(`http://localhost:5005/three`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setchickenwings(data)
        }
      }).catch((err) => console.log(err));
  }, []);

  return (

    <div id='hom'>
      <div className="container py-4 " style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Etsy's Guide to Home</h2>
        <div className="row">


          <div className="col-6 col-lg-2 mb-4">
            <img src={h1} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Home Decor</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h2} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Kitchen & Dining</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h3} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Furniture</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h4} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Vintage Rugs</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h5} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Lighting  </p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h6} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center"> Bedding</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h7} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Wall Decor & Mirrors</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h8} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Original Paintings</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h9} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Home Improvement</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h10} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Curtains</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h11} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Storage & Organisation</p>
          </div>

          <div className="col-6 col-lg-2 mb-4">
            <img src={h12} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Bathroom</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h13} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Artisanal Dinnerware</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h14} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Outdoor Decor</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h15} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Garden Decor</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h16} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Home Decor</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h17} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Candles & Fragrance</p>
          </div>
          <div className="col-6 col-lg-2 mb-4">
            <img src={h18} className="img-fluid rounded rounded-circle" />
            <p className="mt-2 fw-semibold text-center">Vintage Decor</p>
          </div>



        </div>
      </div>


      {/*  */}
      <div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Spring-ready linens</h2>

        <div className="row g-4">

          {searchTerm && filteredChickenwings.length === 0 ? (
            <h2 className='text-center'>Oops! No items found😔 </h2>
          ) : (
            (searchTerm ? filteredChickenwings : chickenwings).map((item) => (
              <div className="col-12 col-sm-6 col-lg-3 text-center" key={item._id}>
                <div className="card h-100 position-relative" id='clr10'>


                  <img
                    src={item.img}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: '200px' }}
                  />

                  <div className="card-body">
                    <h5 className="card-title fw-bold">{item.title}</h5>
                    <p className="card-text">{item.rating}</p>

                    <div className="mb-3">
                      <span className="fw-bold text-success fs-5">₹{item.price}</span>

                    </div>
                    {cartProducts.find(Items => Items._id === item._id) ? (


                      <button className="btn btn-info" onClick={() => { deleteCart(item) }}>Remove From Cart😍 </button>) :
                      (<button className="btn btn-info" onClick={() => { addCart(item) }}>Add to Cart❤️ </button>)
                    }
                  </div>

                </div>
              </div>
            )))}
        </div>
      </div>

    </div>
  )
}

export default Home