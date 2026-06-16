import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import "./Edit2.css";
const Edit2 = () => {

  const {id} = useParams()
  const [productData, setProductData] = useState({
    title:"",
    price:"",
    img:""
  })

  useEffect(()=>{
    fetch(`http://localhost:5005/hhh/${id}`)
    .then(res=>res.json())
    .then((data)=>setProductData(data))
  })

  const handleUpdate = (event)=>{
   event.preventDefault()
    const form = event.target
    const title = form.title.value
    const price = form.price.value
    const img=form.img.value

    const productObj = {title, price, img}
    console.log(productObj)

    fetch(`http://localhost:5005/iii/${id}`,{
      method:"PATCH",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify(productObj),
    }).then((res)=>res.json()).then((Data)=>{
      alert("Update pannitan da")
      window.location.href = '/update3'
    })
  }

  return (
    <div>
      
         <form onSubmit={handleUpdate} className="form-container">

  <div className="form-group">
    <label htmlFor="title">Title</label>
    <input type="text" name="title" id="title" defaultValue={productData.title} />
  </div>

  <div className="form-group">
    <label htmlFor="price">Price</label>
    <input type="number" name="price" id="price" defaultValue={productData.price} />
  </div>

  <div className="form-group">
    <label htmlFor="img">Image</label>
    <input type="text" name="img" id="img" defaultValue={productData.img} />
  </div>

  <button type="submit" id="sub-btn">Submit</button>

</form>
    </div>
  )
}

export default Edit2