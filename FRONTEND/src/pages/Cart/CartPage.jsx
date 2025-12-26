import React, { useContext } from 'react'
import '../Cart/CartPageCss.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router';

const CartPage = () => {

  const { cartItems, food_list, removeFromCart,url, getTotalCartAmount } = useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <br />
        <hr />

        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className='cart-items-title cart-items-item'>
                  <img src={url + "/images/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>₹{item.price * cartItems[item._id]}</p>
                  <p className='cross' onClick={() => removeFromCart(item._id)}>X</p>
                </div>
                <hr />
              </div>

            )
          }
        })}
      </div>

      <div className="cart-bottom">
        <div className="div cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>Rs.{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>₹{getTotalCartAmount() === 0 ? 0:50}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+50}</b>
            </div>
          </div>
            <button onClick={()=> navigate('/placeorder')}>Proceed to Checkout</button>

        </div>

        {/* <div className="cart-promocode">
          <div>
            <p>If you have a promocode, Enter it here</p>
            <div className='cart-promocode-input'>
              <input type="text" name="" id="" placeholder='Promocode' />
              <button>Submit</button>
            </div>
          </div>
        </div> */}
      </div>

    </div>
  )
}

export default CartPage
