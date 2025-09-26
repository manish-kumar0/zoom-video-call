import React from 'react'
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'
export default function LandingPage() {


    const router = useNavigate();

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>My Video Call App</h2>
                </div>
                <div className='navlist'>
                    <p onClick={() => {
                        router("/aljk23")
                    }}>Join as Guest</p>
                    <p onClick={() => {
                        router("/auth")

                    }}>Register</p>
                    <div onClick={() => {
                        router("/auth")

                    }} role='button'>
                        <p>Login</p>
                    </div>
                </div>
            </nav>


            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "#FF9839" }}>Connect</span> with your loved Ones</h1>

                    <p>Cover a distance by My Video Call App</p>
                    <div role='button'>
                        <Link to={"/auth"}>Get Started</Link>
                    </div>
                </div>
                <div>

                    <img src="/mobile.png" alt="" />

                </div>
            </div>

            <div style={{textAlign: "center", marginBottom:"20px"}}>
                <a href="https://www.linkedin.com/in/manish-kumar-48600030b/" style={{ color: "white", textDecoration: "none", margin:"5px" }}><i class="fa-brands fa-linkedin"></i></a>
                <a href="https://github.com/manish-kumar0" style={{ color: "white", textDecoration: "none", margin:"5px" }}><i class="fa-brands fa-github"></i></a>
                <a href="https://x.com/Manish27582827" style={{ color: "white", textDecoration: "none", margin:"5px" }}><i class="fa-brands fa-twitter"></i></a>
                <a href="https://www.facebook.com/profile.php?id=100068583256430" style={{ color: "white", textDecoration: "none", margin:"5px" }}><i className="fa-brands fa-facebook"></i></a>
                <a href="https://www.instagram.com/manish_singh_1152/" style={{ color: "white", textDecoration: "none", margin:"5px" }}><i class="fa-brands fa-instagram"></i></a>
            </div>



        </div>
    )
}
