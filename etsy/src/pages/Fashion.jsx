import React from 'react'
import f1 from'../images/f1.avif'
import f2 from'../images/f2.avif'
import f3 from'../images/f3.avif'
import f4 from'../images/f4.avif'
import f5 from'../images/f5.avif'
import f6 from'../images/f6.avif'
import f7 from'../images/f7.avif'
import f8 from'../images/f8.avif'
import f9 from'../images/f9.avif'
import f10 from'../images/f10.avif'
import f11 from'../images/f11.avif'
import f12 from'../images/f12.avif'
import f13 from'../images/f13.avif'
import f14 from'../images/f14.avif'
import f15 from'../images/f15.avif'
import f16 from'../images/f16.avif'
import f17 from'../images/f17.avif'
import f18 from'../images/f18.avif'
import Fash from '../products/Fash'
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import{useDispatch, useSelector} from "react-redux"
import"./Fashion.css"
import { useState ,useEffect} from 'react'

const Fashion = ({searchTerm}) => {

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
    fetch(`http://localhost:5005/ggg`)
    .then((res)=>res.json())
    .then((data)=>{
      if(Array.isArray(data)){
        setchickenwings(data)
      }
    }).catch((err)=> console.log(err));
  }, []); // ✅ add []

  return (
  // ... rest stays exactly the same
    <div id='fas'>
         <div className="container py-4 "  style={{ fontFamily: "gergia" }}>
             <h2 className="mb-4 fw-bold text-center">Etsy's Guide to Fashion</h2>
      <div className="row">
        

        <div className="col-6 col-lg-2 mb-4">
          <img src={f11} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Women's Clothing</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f2} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Men's CLothing</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f3} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Baby Clothing</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f4} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Free Delivery</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src = {f5} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Sweat Shirts</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f6} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Dresses</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f7} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Necklaces</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f8} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Jewellery</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f9} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Earrings</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f10} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Birthstone Jewellery</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f11} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Accessories</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={f12} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Rings</p>
          </div>
           <div className="col-6 col-lg-2 mb-4">
          <img src={f13} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Baseball Hats</p>
        </div>
         <div className="col-6 col-lg-2 mb-4">
          <img src={f14} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Handbags</p>
        </div>
         <div className="col-6 col-lg-2 mb-4">
          <img src={f15} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Charms & Keyrings</p>
        </div>
         <div className="col-6 col-lg-2 mb-4">
          <img src={f16} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Hair Accessories</p>
        </div>
         <div className="col-6 col-lg-2 mb-4">
          <img src={f17} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Linen Clothing</p>
        </div>
         <div className="col-6 col-lg-2 mb-4">
          <img src={f18} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Travel-Haves</p>
        </div>
        
       

      </div>
       </div>


       {/*  */}
<div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Explore personalised jewellery</h2>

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
                      (<button className="btn btn-info" onClick={() => { addCart(item) }}>Add to Cart❤️ </button>)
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

export default Fashion