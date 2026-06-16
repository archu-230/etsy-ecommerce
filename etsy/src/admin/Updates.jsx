import React, { useEffect, useState } from 'react'
import{toast} from "react-toastify"
import {Link} from "react-router-dom"
const Updates = () => {
  const[productItems,setProductsItems] = useState([]);
    useEffect(()=>{
      fetch("http://localhost:5005/shoes")                             
      .then((res) =>res.json())
      .then((data)=>
      setProductsItems(data))
    },[])
      const DeleteItems =(id) => {
        fetch(`http://localhost:5005/foods/${id}`,{
          method:"DELETE"
        })
        .then((res) => res.json())
        .then((data) => {
          toast.error ("deleted Successfully");
          setProductsItems((prevProductItems)=> prevProductItems.filter((Item) => Item._id !== id));
        }
      
  
  )}
  return (
    <div>
<div className='card table2'>
<div className='card-body'>
  <table>
    <div className='table1'>
<tr>
  <th>TITLE</th>
  <th>IMAGE</th>
  <th>RATING</th>
  <th>PRICE</th>
  <th>FOODTYPE</th>
  <th>QUANTITY</th>
  <th>ACTIONS</th>
</tr>
{productItems.map((Item)=>(
   <tr key ={Item._id}>
  <td>{Item.title}</td>
  <td><img src={Item.img} alt="" /></td>
  <td>{Item.rating}</td>
  <td>{Item.price}</td>
  <td>{Item.food}</td>
  <td>{Item.quantity}</td>
  <button className ="table3" placeholder="delete" onClick={() => DeleteItems(Item._id)}>DELETE</button>
{/* <a href="/edit">
  <button>Edit</button>
</a> */}
<li><Link to={`/edit/${Item._id}`} >Edit</Link></li>


</tr>
))}
    </div>
  </table>
</div>
</div>
    </div>
  )
}

export default Updates