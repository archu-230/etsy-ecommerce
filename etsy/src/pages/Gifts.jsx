import React from 'react'
import g1 from'../images/g1.avif'
import g2 from'../images/g2.webp'
import g3 from'../images/g3.avif'
import g4 from'../images/g4.avif'
import g5 from'../images/g5.avif'
import g6 from'../images/g6.avif'
import g7 from'../images/g7.avif'
import g8 from'../images/g8.webp'
import g9 from'../images/g9.avif'
import g10 from'../images/g10.webp'
import g11 from'../images/g11.avif'
import g12 from'../images/g12.avif'
import Gif from '../products/Gif'
import "./Gifts.css"
import { useState ,useEffect} from 'react'
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import{useDispatch, useSelector} from "react-redux"
const Gifts = ({searchTerm}) => {

  const cartProducts = useSelector((state) => state.cart.cartItems);     
  const dispatch = useDispatch(); 
  const addCart = (item) => dispatch(addToCart(item));
  const deleteCart = (item) => dispatch(deleteFromCart(item));

  const [chickenwings, setchickenwings] = useState([])

  // ✅ ADD THIS
  const filteredChickenwings = chickenwings.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(()=>{
    fetch(`http://localhost:5005/nine`)
    .then((res)=>res.json())
    .then((data)=>{
      if(Array.isArray(data)){
        setchickenwings(data)
      }
    }).catch((err)=> console.log(err));
  }, []); // ✅ add []

  return (
   // ... rest stays exactly the same
    <div id='gif'>
         <div className="container py-4 "  style={{ fontFamily: "gergia" }}>
             <h2 className="mb-4 fw-bold text-center">Etsy’s Best Gift Guides</h2>
      <div className="row">
        

        <div className="col-6 col-lg-2 mb-4">
          <img src={g1} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Birthday Gifts</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g2} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Gifts for Friends</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g3} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Best of Easter</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g4} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Lucky Girl Gifts</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src = {g5} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Milestone Birthdays  </p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g6} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center"> Anniversary Gifts </p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g7} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Engagements Gifts</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g8} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Personalised Gifts</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g9} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Gifts for Him</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g10} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Gifts for Her</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g11} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Gifts for Kids</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={g12} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Gifts for Pets</p>
        </div>

      </div>
       </div>


       {/*  */}
<div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Best-selling gifts they’ll love</h2>

        <div className="row g-4">

          {searchTerm && filteredChickenwings.length === 0 ? (
            <h2 className='text-center'>Oops! No items found😔 </h2>
          ) : (
            (searchTerm ? filteredChickenwings : chickenwings).map((item) => (
              <div className="col-12 col-sm-6 col-lg-3 text-center" key={item._id}>
                <div className="card h-100 position-relative" id='clr10'>
{/* 
                  <span className="badge bg-danger position-absolute top-0 end-0 m-2">
                    30% OFF
                  </span> */}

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
                      (<button className="btn btn-info" onClick={() => { addCart(item) }}>Add to Cart ❤️</button>)
                    }
                  </div>

                </div>
              </div>
            )) )}
        </div>
      </div>
       
    </div>
  )
}

export default Gifts