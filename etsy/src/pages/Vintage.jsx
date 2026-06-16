import React from 'react'
import v1 from'../images/v1.avif'
import v2 from'../images/v2.avif'
import v3 from'../images/v3.avif'
import v4 from'../images/v4.avif'
import v5 from'../images/v5.avif'
import b46 from '../images/b46.webp'
import Vin from '../products/Vin'
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import{useDispatch, useSelector} from "react-redux"
import { useState ,useEffect} from 'react'
import "./Vintage.css"
const Vintage = ({searchTerm}) => {

  const cartProducts = useSelector((state) => state.cart.cartItems);     
  const dispatch = useDispatch(); 
  const addCart = (item) => dispatch(addToCart(item));
  const deleteCart = (item) => dispatch(deleteFromCart(item));

  const [chickenwings, setchickenwings] = useState([])

  
  const filteredChickenwings = chickenwings.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(()=>{
    fetch(`http://localhost:5005/bbb`)
    .then((res)=>res.json())
    .then((data)=>{
      if(Array.isArray(data)){
        setchickenwings(data)
      }
    }).catch((err)=> console.log(err));
  }, []); 

  return (
 
    <div id='vin'>
         <div className="container py-4"  style={{ fontFamily: "gergia" }}>
             <h2 className="mb-4 fw-bold text-center">Etsy’s Best Vintage Finds</h2>
      <div className="row ">
        

        <div className="col-6 col-lg-2 mb-4 ">
          <img src={v1} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center ">Vintage Kitchen</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={v2} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Denim</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={v3} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Arrival</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={v4} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Brooches</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src = {v5} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Bridals</p>
        </div>
        <div className="col-6 col-lg-2 mb-4">
          <img src={b46} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Vintage Gifts</p>
        </div>

   
      </div>
       </div>


       {/*  */}
<div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Etsy has not evaluated these items’ descriptions, conditions or authenticity.</h2>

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
                      <del className="text-muted ms-2"> {item.oldPrice}</del>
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

export default Vintage