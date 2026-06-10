
import React, { useState } from 'react'
import "../Styles/Login.css"
import { FaEnvelope } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { BsGoogle } from "react-icons/bs";
import { SiTicktick } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")


    // APi Integration 

    const handleRegister = async () => {
        try {
            const resposne = await fetch("http://localhost:5000/auth/register-user",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username,
                        email: email,
                        password: password
                    })
                }
            )
            if (resposne.ok) {
                navigate("/login")
                const data = await resposne.json()
                setMessage(data.message)
                alert("Registerd Successfully")
            }
        } catch (error) {
            console.log("Server : ", error.message)
        }
    }

    const [active, setactive] = useState(false)
    // const navigate = useNavigate();
    return (
        <>
            <div className='loginpage'>

                <div className='partsoflogin1'>
                    <div className='TheGamers' onClick={() => navigate("/")} ><h1>The <span className='red'> Gamers</span></h1> </div>

                    <div className='welcome'><h1>CREATE ACCOUNT</h1> </div>
                    <div className='signinto'>Join us to start your horological journey</div>

                    <div>  Username : <br />
                        <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" placeholder='     Type Username Here  ✉️' className={`emailbar ${active ? "active" : ""}`} />

                    </div>
                    <div> Email Address: <br />
                        <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder='     Type Email Here  ✉️' className={`emailbar ${active ? "active" : ""}`} />

                    </div>
                    <br />

                    <div><CiLock />  Password: <br />
                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder='    Type Password Here  🔐' className={`password ${active ? "active" : ""}`} />
                    </div>

                    <br />
                    <div className=''>
                        <input type="checkbox" className='cheakbox' />Remember Me </div> <br />

                    <div className='forgetbox'> Forgot password?</div>

                    <br />




                    <button onClick={handleRegister} className='logininbox'>Create Account </button>

                    {
                        message ? <><h1>{message}</h1></> : <></>
                    }



                    <br /><br /><br />



                    <div className='margin'> -------------------Or Continue With---------------------</div>


                    <br /><br />


                    <div><button className='googlesignin'><BsGoogle />............... Continue With Google</button></div>



                    <br /><br />





                    <div className='margin'>Don't have an account? 
                        <Link to="/login" >
                        <span className='creataccount'> Login</span>
                        </Link>
                        </div>



                    <br /><br />



                    <div className='margin2'>
                        <span className='creataccount' onClick={() => navigate("/")}>

                            Back to Home

                        </span>
                    </div>



                </div>














                <div className='partsoflogin2'>
                    <div className='heading'><h1>Welcome to The Gamer's World</h1></div>
                    <div className='welcomparagraph'>Experience a professional gaming platform where high-quality games, smooth performance, and immersive design come together to deliver next-level entertainment.</div>

                    <div className='points'><SiTicktick />  Free All Games</div>
                    <div className='points'><SiTicktick />  Games Unlimited</div>
                    <div className='points'><SiTicktick />  Game Designes are cool and Pro level</div>
                    <div className='points'><SiTicktick />  Play and make vedio on youtube</div>




                </div>

            </div>
        </>
    )
}

export default Register
