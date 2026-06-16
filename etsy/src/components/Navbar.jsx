
import React ,{useState} from 'react'
import {Link} from "react-router-dom"
import"./Navbar.css";
import logo3 from"../images/logo3.jpg";
function Navbar({setSearchTerm}){  
  const [isAdmin, setIsAdmin] = useState(false);
  const handleAdminClick = () => {
  if (!isAdmin) {
    const password = prompt("Enter Admin Password:");

    if (password === "appu") {   
      setIsAdmin(true);
      alert("Access Granted");
    } else {
      alert("Wrong Password");
    }
  }
};
return (
    <div>
       <div className="sticky-top custom-navbar shadow-sm" style={{ zIndex: 1020, backgroundColor: "#fff" }}>
      <nav className="navbar navbar-expand-lg px-3" id="tp">
        <div className="container-fluid">

        
          <img src={logo3} alt="logo" style={{ height: "50px" }} className="logo" />

          
          <button
            className="navbar-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#topNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          
          <div className="collapse navbar-collapse mt-2" id="topNavbar">
            
            
            <form className="d-flex mx-auto my-2 my-lg-0 w-50 search-form">
              <input
                className="form-control"
                type="search"
                placeholder="Search in Etsy..."
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>


        
            <div className="d-flex gap-5 align-items-center mt-3 mt-lg-0 fw-bold icons-collapse justify-content-center">

             <Link to="/profile" className="text-decoration-none text-dark text-center">
  <i className="bi bi-person-circle"></i>
  <p className="m-0 small">Profile</p>
</Link>
  

              <div className="text-center">
                <i className="bi bi-heart"></i>
                <p className="m-0 small">Wishlist</p>
              </div>

              <div className="text-center">
            
               
                 <Link to="/cart" className="text-decoration-none text-dark">
               <i className="bi bi-cart4 fs-5"></i>
                 <p className="m-0 small">Cart</p>
               </Link>
              </div>

                 {/* Admin Dropdown */}
    <div className="dropdown">
  <button
  className="btn fw-bold dropdown-toggle category-link"
  type="button"
  data-bs-toggle={isAdmin ? "dropdown" : ""}
  onClick={handleAdminClick}
>
  Admin
</button>

      <ul className="dropdown-menu">
        <li>
          <Link to="/upload" className="dropdown-item">Upload1</Link>
        </li>
        <li>
          <Link to="/updates" className="dropdown-item">Update1</Link>
        </li>
         <li>
          <Link to="/uploads" className="dropdown-item">Upload2</Link>
        </li>
         <li>
          <Link to="/update" className="dropdown-item">Update2</Link>
        </li>
         <li>
          <Link to="/upload1" className="dropdown-item">Upload3</Link>
        </li>
         <li>
          <Link to="/update1" className="dropdown-item">Update3</Link>
        </li>
         <li>
          <Link to="/upload2" className="dropdown-item">Upload4</Link>
        </li>
         <li>
          <Link to="/update2" className="dropdown-item">Update4</Link>
        </li>
         <li>
          <Link to="/upload3" className="dropdown-item">Upload5</Link>
        </li>
         <li>
          <Link to="/update3" className="dropdown-item">Update5</Link>
        </li>
         <li>
          <Link to="/upload4" className="dropdown-item">Upload6</Link>
        </li>
         <li>
          <Link to="/update4" className="dropdown-item">Update6</Link>
        </li>
      </ul>
    </div>
 
            </div>
          </div>
        </div>
      </nav>

      <div className="category-bar  py-2" id="tpp">
        <div className="category-scroll d-flex gap-4 px-3 fw-bold" >
          <Link to="/" className="category-link">Home</Link>
          <Link to="/gifts" className="category-link">Gifts</Link>
          <Link to="/vintage" className="category-link">Vintage</Link>
          <Link to="/fashion" className="category-link">Fashion</Link>
          <Link to="/best" className="category-link">Best</Link>
          <Link to="/registry" className="category-link">Registry</Link>
         
        </div>
      </div>
    </div>
    </div>
  )
}

export default Navbar
