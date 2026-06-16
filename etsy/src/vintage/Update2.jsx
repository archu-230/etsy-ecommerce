import React, { useEffect, useState } from 'react'
import{toast} from "react-toastify"
import {Link} from "react-router-dom"
import"./update2.css"
const Update2 = () => {
  const[productItems,setProductsItems] = useState([]);
    useEffect(()=>{
      fetch("http://localhost:5005/bbb")                             
      .then((res) =>res.json())
      .then((data)=>
      setProductsItems(data))
    },[])
      const DeleteItems =(id) => {
        fetch(`http://localhost:5005/eee/${id}`,{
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
  <div className="card table2">
    <div className="card-body">
      <table className="table1">
        <thead>
          <tr>
            <th>TITLE</th>
            <th>IMAGE</th>
            <th>RATING</th>
            <th>PRICE</th>
        
            <th>QUANTITY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
  
        <tbody>
          {productItems.map((Item) => (
            <tr key={Item._id}>
              <td>{Item.title}</td>
              <td><img src={Item.img} alt="" /></td>
              <td>{Item.rating}</td>
              <td>{Item.price}</td>
             
              <td>{Item.quantity}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => DeleteItems(Item._id)}
                >
                  DELETE
                </button>
  
                <Link to={`/edit1/${Item._id}`} className="edit-btn">
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
      </div>
  )
}

export default Update2