import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = ({ children }) => {

    const [auth, setAuth] = useState(null)

    useEffect(() => {

        const fetchAuth = async () => {

            try {

                const response = await fetch(
                    "http://localhost:5000/auth/auth-check",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                )

                if (response.ok) {
                    setAuth(true)
                } else {
                    setAuth(false)
                }

            } catch (error) {

                console.log("Server Error:", error.message)
                setAuth(false)
            }
        }

        fetchAuth()

    }, [])

    // WAIT until auth check completes
    if (auth === null) {
        return <h1>Loading...</h1>
    }

    return auth ? children : <Navigate to="/login" />
}

export default ProtectedRoutes