import React from 'react'
import './footerCss.css'
import { assets } from '../../assets/assets'

const FooterCompo = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">

                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reprehenderit, dolorum laudantium. Cum atque debitis sit, quod earum culpa architecto praesentium temporibus, necessitatibus possimus quo vel beatae rem modi voluptates! Perferendis?</p>

                            <div className="footer-social-icons">
                                <img src={assets.facebook_icon} alt="" />
                                <img src={assets.twitter_icon} alt="" />
                                <img src={assets.linkedin_icon} alt="" />
                            </div>
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About US</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+91-986-547-2569</li>
                        <li>tomato@gmail.com</li>
                    </ul>
                </div>
            </div>

            <hr />

            <p className="footer-copyright">
                Copyright 2024 @ Tomato.com - All Right Reserved.
                
            </p>
        </div>
    )
}

export default FooterCompo
