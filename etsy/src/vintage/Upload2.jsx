
import React from 'react'
import {toast, ToastContainer } from 'react-toastify';
import"./upload2.css"
const Upload2= () => {
    const handleSubmit = (event)=>{
        event.preventDefault();
        const form = event.target;
        const title = form.title.value;
        const img= form.img.value;
        const price=form.price.value;
        const rating=form.rating.value;
        const quantity = 1;

        if(title==="" ||img==="" || price===""  || rating==="" || quantity==="")
            {
               toast.warn("fill the required fields") ;
            }
        
            const foodObj = {title,img,price,rating,quantity};
            console.log(foodObj);

            fetch('http://localhost:5005/aaa',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(foodObj)
            }).then((res)=>res.json())
            .then((data)=> {
                toast.success("data added successfully");
                form.reset();
                window.location.href = '/update2';
            })
          }
  return (
    
          <div>
        <ToastContainer/>
    
      <div className="card upload6">
  <div className="card-body upload5">
    <form onSubmit={handleSubmit}>
      <h2>UPLOAD</h2>

      <div className="upload-group">
        <label><b>TITLE</b></label>
        <input type="text" name="title" />
      </div>

      <div className="upload-group">
        <label><b>IMAGE</b></label>
        <input type="text" name="img" />
      </div>

      <div className="upload-group">
        <label><b>RATING</b></label>
        <input type="text" name="rating" />
      </div>

      <div className="upload-group">
        <label><b>PRICE</b></label>
        <input type="number" name="price" />
      </div>

      <div className="upload7">
        <button type="submit" className="btn btn-primary">Upload</button>
      </div>

    </form>
  </div>
</div>
    </div>
    
  )
}

export default Upload2