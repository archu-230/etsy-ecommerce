


import React from 'react'
import {toast, ToastContainer } from 'react-toastify';

const Upload = () => {
    const handleSubmit = (event)=>{
        event.preventDefault();
        const form = event.target;
        const title = form.title.value;
        const img= form.img.value;
        const price=form.price.value;
       
        const food=form.food.value;
        const quantity = 1;

        if(title==="" ||img==="" || price===""  || food==="" || quantity==="")
            {
               toast.warn("fill the required fields") ;
            }
        
            const foodObj = {title,img,price,food,quantity};
            console.log(foodObj);

            fetch('http://localhost:5005/tshirt',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(foodObj)
            }).then((res)=>res.json())
            .then((data)=> {
                toast.success("data added successfully");
                form.reset();
                window.location.href = '/updates';
            })
          }
  return (
    
          <div>
        <ToastContainer/>
    
     <div class="card upload6">
         <div class="card-body upload5">
     <form onSubmit={handleSubmit}>
            <h2>UPLOAD</h2>
            <div class="upload0">
                <label value="title"><b>TITLE</b></label>
                <input type="text" name="title" />
            </div>
            < div class="upload1">
                <label value="img"><b>IMAGE</b></label>
                <input type='text' name="img"/>
                </div> 
                <div class="upload2">
                <label value="food"><b>FOOD</b></label>
                <input type='text' name="food" />
                </div>
             
                <div class="upload4">
                <label value="price"><b>PRICE</b></label>
                <input type='number' name='price' />
            </div>
            <div class="upload7">
                <button type="submit" class="btn btn-primary">upload</button>
                
            </div>
        </form>
        </div>
        </div>
    </div>
    
  )
}

export default Upload