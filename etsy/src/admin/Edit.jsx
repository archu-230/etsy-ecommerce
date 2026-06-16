import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Edit = () => {

  const {id} = useParams()
  const [productData, setProductData] = useState({
    title:"",
    price:"",
    img:""
  })

  useEffect(()=>{
    fetch(`http://localhost:5005/fooding/${id}`)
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

    fetch(`http://localhost:5005/allproducts/${id}`,{
      method:"PATCH",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify(productObj),
    }).then((res)=>res.json()).then((Data)=>{
      alert("Update pannitan da")
      window.location.href = '/updates'
    })
  }

  return (
    <div>
      
        <form  onSubmit={handleUpdate}>

            <div className="upload-title">
            <label value="title">Title</label>
            <input type="text" name="title" id="title" defaultValue={productData.title} />
            </div>

            <div className="upload-num">
            <label value="price">Price</label>
            <input type="number" name="price" id='price' defaultValue={productData.price} />
            </div>

            <div className="upload-img">
            <label value="img">Image</label>
            <input type="text"   name="img" id='img' defaultValue={productData.img}/>
            </div>

            <input type="submit" name="btn" value='submit' id="sub-btn" />

        </form>
    </div>
  )
}

export default Edit