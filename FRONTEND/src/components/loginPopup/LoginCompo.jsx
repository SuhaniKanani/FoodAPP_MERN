import React, { useContext, useState } from 'react'
import './LoginCss.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"
import { useEffect } from 'react'

const LoginCompo = ({ setShowLogin }) => {

    const { url, setToken } = useContext(StoreContext);
    const [currentState, setCurrentState] = useState("Login");
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onLogin = async (event) => {
        event.preventDefault();

        let newUrl = url;
        if (currentState === "Login") {
            newUrl += "/api/user/login"
        }
        else {
            newUrl += "/api/user/register"
        }

        const response = await axios.post(newUrl, data);
        if (response.data.success) {
            setToken(response.data.token);
            localStorage.setItem("token", response.data.token);
            setShowLogin(false);
        }
        else {
            alert(response.data.message);
        }
    }


    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className='login-popup-container'>

                <div className="login-popup-title">
                    <h2>{currentState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>

                <div className="login-popup-inputs">
                    {currentState === "Login" ? <></> : <input type="text" name='name' onChange={onChangeHandler} value={data.name} placeholder='Your Name' required />}

                    <input type="email" placeholder='Your Email' name='email' onChange={onChangeHandler} value={data.email} required />
                    <input type="pasword" placeholder='Your Password' name='password' onChange={onChangeHandler} value={data.password} required />
                </div>
                <button type='submit'>{currentState === "Signup" ? "Create account" : "Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, i agree to the terms of use & privacy policy.</p>
                </div>

                {currentState === "Login" ? <p>Create a new account? <span onClick={() => setCurrentState("Signup")}>Click here</span></p> : <p>Already have an account? <span onClick={() => setCurrentState("Login")}>Login</span></p>}



            </form>
        </div>
    )
}

export default LoginCompo
