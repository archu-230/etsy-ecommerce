import React from "react";
import r1 from"../images/r1.webp"
import r3 from"../images/r3.webp"
import r4 from"../images/r4.webp"
import Reg from "../products/Reg";
import"./Registry.css"
import { addToCart, deleteFromCart } from '../store/cartslice/Cartslice'
import{useDispatch, useSelector} from "react-redux"
const Registry = ({searchTerm}) => {
  
     const filteredReg = Reg.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const cartProducts = useSelector((state) => state.cart.cartItems);     
    const dispatch = useDispatch(); 
    const addCart = (item) => dispatch(addToCart(item));
  const deleteCart = (item) => dispatch(deleteFromCart(item));
  return (
    <div style={{ fontFamily: "gergia" }} id="reg">

      
      <div className="container-fluid text-center py-5 text-dark " >
        <h1 className="mb-3 fw-semibold">Etsy Registry</h1>
        <p className="mb-4">
          Make every milestone (big and small) meaningful with extra-special gifts.
        </p>

        <button className="btn btn-outline-light rounded-pill px-4 py-2">
          Find a registry →
        </button>

        <div className="container mt-5">
          <div className="row g-4">

            <div className="col-12 col-md-6 col-lg-4">
              <div className="card border-0 rounded-4 overflow-hidden">
                <img
                  src={r1}
                  alt="wedding"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center bg-light">
                  <h4>Wedding Registry</h4>
                  <p>
                    Start your new life together with personalised pieces,
                    well-crafted housewares, and more.
                  </p>
                  <button className="btn btn-outline-dark rounded-pill px-4">
                    Get started
                  </button>
                </div>
              </div>
            </div>

            
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card border-0 rounded-4 overflow-hidden">
                <img
                  src={r3}
                  alt="baby"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center bg-light">
                  <h4>Baby Registry</h4>
                  <p>
                    Welcome your little one with custom items and the cutest creations.
                  </p>
                  <button className="btn btn-outline-dark rounded-pill px-4">
                    Get started
                  </button>
                </div>
              </div>
            </div>

           
            <div className="col-12 col-md-6 col-lg-4 mx-auto">
              <div className="card border-0 rounded-4 overflow-hidden">
                <img
                  src={r4}
                  alt="gift"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center bg-light">
                  <h4>Gift Registry</h4>
                  <p>
                    Celebrate any occasion with a wishlist of incredible items.
                  </p>
                  <button className="btn btn-outline-dark rounded-pill px-4">
                    Get started
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>


      
       {/*  */}
<div className="container py-5" style={{ fontFamily: "gergia" }}>
        <h2 className="mb-4 fw-bold text-center">Explore personalised jewellery</h2>

        <div className="row g-4">

          {searchTerm && filteredReg.length === 0 ? (
            <h2 className='text-center'>Oops! No items found😔 </h2>
          ) : (
            (searchTerm ? filteredReg : Reg).map((item) => (
              <div className="col-12 col-sm-6 col-lg-3 text-center" key={item.id}>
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
                    {/* <p className="card-text">{item.rating}</p> */}

                    <div className="mb-3">
                      <span className="fw-bold text-success fs-5">₹{item.price}</span>
                      <del className="text-muted ms-2">₹ {item.oldPrice}</del>
                    </div>
                    {cartProducts.find(Items => Items.id === item.id) ? (


                      <button className="btn btn-info" onClick={() => { deleteCart(item) }}>Remove From Cart </button>) :
                      (<button className="btn btn-info" onClick={() => { addCart(item) }}>Enjoy our products🤗 </button>)
                    }
                  </div>

                </div>
              </div>
            )) )}
        </div>
      </div>
       

     
      <div className="container py-5">
        <h3 className="text-center mb-4">Questions? We've got answers</h3>

        <div className="accordion" id="faqAccordion">

          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target="#q1"
              >
                How do I add items to an Etsy registry?
              </button>
            </h2>
            <div id="q1" className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                You can add items by browsing products and clicking "Add to registry".
              </div>
            </div>
          </div>

          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target="#q2"
              >
                How do I find an Etsy registry?
              </button>
            </h2>
            <div id="q2" className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Use the search option and enter the person's name or registry title.
              </div>
            </div>
          </div>

         
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target="#q3"
              >
                How do I access my registry?
              </button>
            </h2>
            <div id="q3" className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Log in and go to your profile → Registry section.
              </div>
            </div>
          </div>

          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target="#q4"
              >
                Is an Etsy Registry free?
              </button>
            </h2>
            <div id="q4" className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Yes, creating and using a registry is completely free.
              </div>
            </div>
          </div>

          
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target="#q5"
              >
                What can you register for on Etsy?
              </button>
            </h2>
            <div id="q5" className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                You can add handmade items, decor, gifts, baby items, and more.
              </div>
            </div>
          </div>

        </div>

        <p className="text-center mt-4">
          Still have questions?{" "}
          <span className="text-decoration-underline">
            Visit our registry help centre
          </span>
        </p>
      </div>

    </div>
  );
};

export default Registry;