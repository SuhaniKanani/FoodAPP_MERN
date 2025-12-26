import React from 'react'
import NavbarCompo from './components/Navbar/NavbarCompo'
import SidebarCompo from './components/Sidebar/SidebarCompo'
import { Route, Routes } from 'react-router-dom'
import ListPage from './pages/List/ListPage'
import OrderPage from './pages/Order/OrderPage'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddPage from './pages/Add/AddPage'

const App = () => {

  const url = "http://localhost:4001"

  return (
    <div>
      <ToastContainer/>
      <NavbarCompo />
      <hr />
      <div className="app-content">
        <SidebarCompo />

        <Routes>
          <Route path="/add" element={<AddPage url={url}/>} />
          <Route path="/" element={<ListPage url={url} />} />
          <Route path="/order" element={<OrderPage url={url} />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
