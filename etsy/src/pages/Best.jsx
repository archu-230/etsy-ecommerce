import React from 'react'
import b1 from'../images/b1.webp'
import b2 from'../images/b2.webp'
import b3 from'../images/b3.webp'
import b4 from'../images/b4.webp'
import b5 from'../images/b5.webp'
import b46 from '../images/b46.webp'
import Bes from '../products/Bes'
import"./Best.css";
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import{useDispatch, useSelector} from "react-redux"
import { useState ,useEffect} from 'react'
const Best = ({searchTerm}) => {

  const cartProducts = useSelector((state) => state.cart.cartItems);     
  const dispatch = useDispatch(); 
  const addCart = (item) => dispatch(addToCart(item));
  const deleteCart = (item) => dispatch(deleteFromCart(item));

  const [chickenwings, setchickenwings] = useState([])

  // ✅ ADD THIS (lowercase c to match your JSX)
  const filteredchickenwings = chickenwings.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(()=>{
    fetch(`http://localhost:5005/lll`)
    .then((res)=>res.json())
    .then((data)=>{
      if(Array.isArray(data)){
        setchickenwings(data)
      }
    }).catch((err)=> console.log(err));
  }, []); // ✅ add []

  return (
  // ... rest stays exactly the same
    <div id='bes'>
         <div className="container py-4 "  style={{ fontFamily: "gergia" }}>
             <h2 className="mb-4 fw-bold text-center">Best of Easter</h2>
      <div className="row ">
        

        <div className="col-6 col-lg-2 mb-4 ">
          <img src={b1} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center ">Easter Decor</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={b2} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Exclusive Finds</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={b3} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Basket Fillers</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src={b4} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Brunch Essentials</p>
        </div>

        <div className="col-6 col-lg-2 mb-4">
          <img src = {b5} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Kids Apparel </p>
        </div>
        <div className="col-6 col-lg-2 mb-4">
          <img src={b46} className="img-fluid rounded rounded-circle" />
          <p className="mt-2 fw-semibold text-center">Etsy's Picks</p>
        </div>

   
      </div>
       </div>


       {/*  */}
<div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Presents you can personalise</h2>

        <div className="row g-4">

          {searchTerm && filteredchickenwings.length === 0 ? (
            <h2 className='text-center'>Oops! No items found😔 </h2>
          ) : (
            (searchTerm ? filteredchickenwings :chickenwings).map((item) => (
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
                      <del className="text-muted ms-2">{item.oldPrice}</del>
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

export default Best