
import React from 'react'
import { ImTarget } from "react-icons/im";
import { GiBatMask } from "react-icons/gi";
import { GiBowieKnife } from "react-icons/gi";
import { FaPersonRifle } from "react-icons/fa6";
import { FaCarCrash } from "react-icons/fa";
import { GiPuzzle } from "react-icons/gi";
import { IoLogoYoutube } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
const FooterWebsite = () => {
  return (
    <>
    <div className='footer'>
        <div className='gamenames'>
            <div className=''><h1><li>GAMESNAME:</li></h1></div>
            <div className=''><li>Dead Shot <ImTarget /></li></div>
            <div className=''><li>Batman  <GiBatMask /></li></div>
            <div className=''><li>Assaisans Creed  <GiBowieKnife /></li></div>
            <div className=''><li>Call of Duty  <FaPersonRifle /></li></div>
            <div className=''><li>Asphalts Series  <FaCarCrash /></li></div>
            <div className=''><li>Mini GAmes  <GiPuzzle /></li></div>

            <div ><li>Note:
              This website is made now and time by time this websites updates.</li>
            </div>
         
        </div>









        <div className='links'>
          <h1>Follow: </h1>
         <div className='linkrow'> <IoLogoYoutube size={30}/><FaFacebook size={30}/><FaInstagram  size={30} /></div>
        </div>





    </div>
      
    </>
  )
}

export default FooterWebsite
