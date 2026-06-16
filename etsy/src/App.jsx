import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Gifts from './pages/Gifts'
import {BrowserRouter,Routes,Route,Navigate,Outlet}  from "react-router-dom"
import Best from './pages/Best'
import Home from './pages/Home'
import Fashion from './pages/Fashion'
import Vintage from './pages/Vintage'
import Registry from './pages/Registry'
import Cart from './pages/Cart'
import Upload from './admin/Upload'
import Updates from './admin/Updates'
import Edit from './admin/edit'
import Update from './home/Update'
import Uploads from './home/Uploads'
import Upload1 from './gifts/Upload1'
import Update1 from './gifts/Update1'
import Upload2 from './vintage/Upload2'
import Update2 from './vintage/Update2'
import Update3 from './fashion/Update3'
import Upload3 from './fashion/Upload3'
import Upload4 from './best/Upload4'
import Update4 from './best/Update4'
import Edit1 from './best/Edit1'
import Edit2 from './fashion/Edit2'
import Edit3 from './gifts/Edit3'
import Edit4 from './home/Edit4'
import Edit5 from './vintage/Edit5'
import Profile from './pages/Profile'

const ProtectedLayout = ({ setSearchTerm, isAdmin, setIsAdmin }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <Navbar setSearchTerm={setSearchTerm} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
      
      {/* Promotional Banner */}
      <div className="bg-light border-bottom py-2 text-center shadow-sm">
        <p className="m-0 fw-medium" style={{ fontSize: '0.9rem', color: '#555' }}>
          🎉 Welcome to Etsy Clone! Enjoy <strong>Free Shipping</strong> on orders above ₹999. <a href="#" className="text-decoration-none" style={{ color: '#d9534f' }}>Shop Now</a>
        </p>
      </div>

      <div className="main-content">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

function App() {
  const [count, setCount] = useState(0)
  const [searchTerm ,setSearchTerm] = useState("")
  const [isAdmin, setIsAdmin] = useState(false);
 

  return (
    <>
    
  
    
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Profile />} />
      <Route element={<ProtectedLayout setSearchTerm={setSearchTerm} isAdmin={isAdmin} setIsAdmin={setIsAdmin} />}>
        <Route path="/gifts" element ={<Gifts searchTerm={searchTerm} />}/>
        <Route path ="best" element ={<Best searchTerm ={searchTerm} />} />
        <Route path="/" element ={<Home searchTerm = {searchTerm}/>}/>
        <Route path="/fashion" element = {<Fashion searchTerm={searchTerm}/>}/>
        <Route path="vintage"  element={<Vintage searchTerm={searchTerm}/>}/>
        <Route path="registry" element={<Registry searchTerm={searchTerm}/>}/>
        <Route path="/upload" element={<Upload/>}/>
        <Route path="/updates" element={<Updates/>}/>
        <Route path="/cart" element ={<Cart/>}/>
        <Route path='/edit/:id' element={<Edit/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
        <Route path="/uploads" element ={<Uploads/>}/>
        <Route path="/update" element ={<Update/>}/>
        <Route path="/upload1" element ={<Upload1/>}/>
        <Route path="/update1" element={<Update1/>}/>
        <Route path="/upload2" element={<Upload2/>}/>
        <Route path="/update2" element={<Update2/>}/>
        <Route path="/upload3" element={<Upload3/>}/>
        <Route path="/update3" element={<Update3/>}/>
        <Route path="/upload4" element={<Upload4/>}/>
        <Route path="/update4" element={<Update4/>}/>
        <Route path="/Profile" element={<Profile/>}></Route>
        <Route path='/edit1/:id' element={<Edit1/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
        <Route path='/edit2/:id' element={<Edit2/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
        <Route path='/edit3/:id' element={<Edit3/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
        <Route path='/edit4/:id' element={<Edit4/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
        <Route path='/edit5/:id' element={<Edit5/>} loader={({params})=>
          fetch(`http://localhost:5005/list/${params.id}`)
        } />
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
