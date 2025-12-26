import React, { useContext, useEffect, useState } from 'react'
import './PlaceOrderCss.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios';
import { useNavigate } from 'react-router';
// import useNavigate from 'react-router-dom';

const PlaceOrderPage = () => {

  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    contact: ""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }))
  }

  const placeOrder = async(event)=>{
    event.preventDefault();
    let orderItems = [];
    food_list.map((item)=>{
      if(cartItems[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    })
    let orderData = {
      address:data,
      items:orderItems,
      amount:getTotalCartAmount() + 50,
    }
    let response = await axios.post(url+"/api/order/place", orderData,{headers:{token}});
    if(response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
    }
    else{
      alert("Error");
    }
  }

  const navigate = useNavigate();
  
    useEffect(()=>{
      if(!token){
        navigate('/cart');
      }
      else if(getTotalCartAmount() === 0){
        navigate('/cart');
      }
    },[token])

  return (
    <div>

      <form onSubmit={placeOrder} className="placeorder">

        <div className="placeorder-left">
          <p className="title">Delivery Information</p>
          <div className="multi-fields">
            <input type="text" name="firstName" onChange={onChangeHandler} value={data.firstName} id="" placeholder='First name' required />
            <input type="text" name="lastName" onChange={onChangeHandler} value={data.lastName} id="" placeholder='Last name' required />
          </div>

          <input type="email" name="email" onChange={onChangeHandler} value={data.email} id="" placeholder='Email' required />
          <input type="text" name="street" onChange={onChangeHandler} value={data.street} id="" placeholder='Street No.' required />

          <div className="multi-fields">
            <input type="text" name="city" onChange={onChangeHandler} value={data.city} id="" placeholder='City' required />
            <input type="text" name="state" onChange={onChangeHandler} value={data.state} id="" placeholder='State' required />
          </div>

          <div className="multi-fields">
            <input type="text" name="pincode" onChange={onChangeHandler} value={data.pincode} id="" placeholder='Pincode' required />
            <input type="text" name="country" onChange={onChangeHandler} value={data.country} id="" placeholder='Country' required />
          </div>

          <input type="text" name="contact" onChange={onChangeHandler} value={data.contact} id="" placeholder='Contact No.' required />

        </div>

        <div className="placeorder-right">
          <div className="div cart-total">
            <h2>Cart Totals</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>₹{getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>₹{getTotalCartAmount() === 0 ? 0 : 50}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <b>Total</b>
                <b>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 50}</b>
              </div>
            </div>
            <button type='submit'>Proceed to Payment</button>

          </div>
        </div>
      </form>

    </div>
  )
}

export default PlaceOrderPage
