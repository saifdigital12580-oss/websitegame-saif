
import React, { useState } from 'react'
import "../Styles/Login.css"
import { FaEnvelope } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { BsGoogle } from "react-icons/bs";
import { SiTicktick } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [active, setactive] = useState(false)

  //  Api integration

  const handlelogin = async () => {
    try {

      const response = await fetch("http://localhost:5000/auth/login-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
           credentials: "include",
            body: JSON.stringify({
            email: email,
            password: password
          })
        }
      )
      const data = await response.json()

      if (response.ok) {
        navigate("/") 
        setMessage(data.message)
        alert("Login Successfully")
      } else {
        setMessage(data.message)
      }

    } catch (error) {
      console.log("Server:", error.message)
    }
  }






  return (
    <>
      <div className='loginpage'>

        <div className='partsoflogin1'>
          <div className='TheGamers' onClick={() => navigate("/")} ><h1>The <span className='red'> Gamers</span></h1> </div>



          <div className='welcome'><h1>Welcome Back</h1> </div>
          <div className='signinto'>Sign in to continue to your account </div>





          <div><FaEnvelope />  Email Address: <br />
            <input value={email}
              onChange={(e) => setEmail(e.target.value)} type="text" placeholder='Type Email Here' className={`emailbar ${active ? "active" : ""}`}
            // onClick={()=> setactive(!active)}
            // onFocus={() => setactive(true)}
            // onBlur={()=> setactive(false)}          
            />

          </div>




          <br />





          <div><CiLock />  Password: <br />
            <input value={password}
              onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Type Password Here' className={`password ${active ? "active" : ""}`} />
          </div>




          <br />




          <div className=''>
            <input type="checkbox" className='cheakbox' />Remember Me </div> <br />

          <div className='forgetbox'> Forgot password?</div>




          <br />




          <button onClick={handlelogin} className='logininbox'>Login In</button>

          {
            message ? <><h1>{message}</h1></> : <></>
          }


          <br /><br /><br />



          <div className='margin'> -------------------Or Continue With---------------------</div>


          <br /><br />


          <div><button className='googlesignin'><BsGoogle />............... Continue With Google</button></div>



          <br /><br />





          <div className='margin'>Don't have an account? 
            <Link to="/register" >
            <span className='creataccount'> Create one now</span>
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

export default Login
