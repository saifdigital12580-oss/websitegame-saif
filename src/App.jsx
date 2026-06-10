import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Headers from './Components/Headers'
import FooterWebsite from './Components/FooterWebsite'
import HomePage from './Pages/HomePage'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Details from './Pages/Details'
import ProtectedRoutes from './hooks/ProtectedRoutes'
import AuthRoutes from './hooks/AuthRoutes'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Router>

        <Routes>
          <Route path="/" element={

            <HomePage />




          } />
          <Route path="/login" element={
            <AuthRoutes>

              <Login />
            </AuthRoutes>
          } />
          <Route path="/register" element={
            <AuthRoutes>

              <Register />
            </AuthRoutes>
          } />

          <Route path="/details" element={
            <ProtectedRoutes>
              <Details />
            </ProtectedRoutes>

          } />
        </Routes>

      </Router>



    </>
  )
}

export default App
