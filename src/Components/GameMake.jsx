
import React from 'react'
import { IoGameController } from "react-icons/io5";
import batmanvideo from "../assets/batmann.mp4";
import deadshotvideo from "../assets/04.05.2026_13.21.22_REC.mp4"
import { ImTarget } from "react-icons/im";
import { GiBatMask } from "react-icons/gi";

const GameMake = () => {
  return (
    <>
      <div className='Display'>

        <div className='firstpart1'>
          <div className='smallhedingtop'>THE ART OF GAMEING WEBSITE</div>
         <div className='Heading'><h1> FREE UNLIMITED GAMES ON WEBSITE</h1></div>
         <div className='para'><p > Experience a professional gaming platform where high-quality games, smooth performance, and immersive design come together to deliver next-level entertainment.</p> </div>




            <div className='IMDBreviewsnetflix-pic'>
            <div className='reviews'></div>
            <div className='smallhedingdown'>Unlimited Games</div>
            </div>
        </div>




           <div className='display-img-box'>
            <img className='scale1' src="https://tse2.mm.bing.net/th/id/OIP.cOeOx0zGzXTnOodPG8aTLQHaEK?r=0&w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
            <img className='scale2' src="https://img.freepik.com/premium-photo/blasted-car-fire-explosion-sparks-action-spot-generative-ai_849906-958.jpg?w=2000" alt="" />
            <img className='scale3' src="https://wallpapercave.com/wp/wp2872535.jpg" alt="" />
          </div>






        {/* <div className='secondpart2'>
         <img src="https://img.freepik.com/free-vector/gradient-gaming-youtube-channel-art_23-2148890371.jpg?size=626&ext=jpg" alt="" />
        </div> */}



      </div>










      
        <div className='game_logo'><h1>Games<IoGameController /></h1></div>

                <div className='gameintro'>
                  <div className='gametext'>
                  
                  <p>The game Suicide Squad: Kill the Justice League is a high-energy, third-person action shooter developed by Rocksteady Studios,
                   set in a vast open-world version of Metropolis. Unlike traditional superhero games such as those featuring Batman, this game flips the perspective by putting players 
                   in control of anti-heroes tasked with an almost impossible mission: taking down the corrupted Justice League under the influence of Brainiac. The gameplay focuses heavily on fast-paced combat, 
                   combining gunplay, traversal abilities, and cooperative mechanics. Each character—including Deadshot, Harley Quinn, King Shark, and Captain Boomerang—has a unique movement style and combat approach,
                    which creates a dynamic and varied gameplay experience.</p></div></div>
         






           <div className='batman_logo'><h1>BATMAN<GiBatMask /></h1></div>





         <div className='Display2'>

          <div className='Batmanintro'>
            <h1>BATMAN:</h1>

           <p> The <u>Batman</u> game franchise, especially the Batman: <u> Arkham series</u>, is widely regarded as one of the most advanced and influential superhero gaming experiences ever created.
             <u>Developed primarily by Rocksteady Studios</u>, these games revolutionized the genre by combining fluid “freeflow” combat, strategic predator-style stealth mechanics, and deep investigative gameplay through detective mode. 
             Instead of simply controlling a character, players are made to truly feel like Batman, using the environment, fear tactics, and precise timing to overcome enemies. Titles like Batman: Arkham Asylum, Batman: Arkham City, and Batman: Arkham Knight also stand out for their complex narratives, 
             where iconic villains such as Joker and Scarecrow are used to explore psychological themes like fear, identity, and chaos. Overall, the Batman games are not just action titles—they are a masterclass in game design, storytelling, and immersive world-building that set a benchmark for modern gaming.</p>

          </div>






          <div className='Batmanvid'>
              <video width="600"height="500"  autoPlay muted loop playsinline width="100%">
             <source src={batmanvideo} type="video/mp4" />
              </video>
         </div>
         </div>



        <div className='Deadshot_logo'>DEADSHOT<ImTarget /></div>


        <div className='Display3'>

          <div className='deadshotintro'>
            
            <h1>DEADSHOT:</h1>

            The <u>Deadshot</u> gaming presence, most notably in Suicide Squad: <u> Kill the Justice League</u>, represents a shift from traditional superhero gameplay toward a precision-based, shooter-focused experience.
            <u>Developed by Rocksteady Studios</u>, this version of Deadshot is not just a side character but a core playable anti-hero defined by accuracy, mobility, and tactical combat.
            Unlike Batman, who relies on stealth and close combat, Deadshot’s gameplay revolves around ranged dominance, using advanced firearms, jetpack-assisted traversal, and aerial targeting systems.
            The mechanics emphasize aiming skill, weak-point targeting, and fast repositioning, making combat feel more like a high-speed third-person shooter than a traditional action brawler.
          </div>




          <div className='deadshotvid'>
            <video width="600"height="500"  autoPlay muted loop playsinline width="100%">
             <source src={deadshotvideo} type="video/mp4" />
              </video>
          </div>



        </div>






















    </>


  )
}

export default GameMake
