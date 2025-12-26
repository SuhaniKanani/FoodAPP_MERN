import React, { useState } from 'react'
import NavbarCompo from './components/Navbar/NavbarCompo'
import { Route, Routes } from 'react-router'
import HomePage from './pages/Home/HomePage'
import CartPage from './pages/Cart/CartPage'
import PlaceOrderPage from './pages/PlaceOrder/PlaceOrderPage'
import FooterCompo from './components/footer/FooterCompo'
import LoginCompo from './components/loginPopup/LoginCompo'
import VerifyPage from './pages/Verify/VerifyPage'
import MyOrdersPage from './pages/MyOrders/MyOrdersPage'

const App = () => {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin ? <LoginCompo  setShowLogin={setShowLogin}/> : <></>}
      <div className='app'>
        <NavbarCompo setShowLogin={setShowLogin} />


        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/placeorder' element={<PlaceOrderPage />} />
          <Route path='/verify' element={<VerifyPage />} />
          <Route path='/myorders' element={<MyOrdersPage />} />
        </Routes>

      </div>

      <FooterCompo />
    </>
  )
}

export default App
