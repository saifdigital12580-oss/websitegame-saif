import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

import { FaHome } from "react-icons/fa";
import { TbListDetails } from "react-icons/tb";
import { MdManageAccounts } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { FiLogIn } from "react-icons/fi";

const Headers = () => {

    const [showMenu, setShowMenu] = useState(false);
    const [isLogin, setIsLogin] = useState(false);

    const navigate = useNavigate();

    // CHECK AUTH
    useEffect(() => {

        const checkAuth = async () => {

            try {

                const response = await fetch(
                    "http://localhost:5000/auth/auth-check",
                    {
                        credentials: "include"
                    }
                );

                if (response.ok) {
                    setIsLogin(true);
                } else {
                    setIsLogin(false);
                }

            } catch (error) {
                console.log(error.message);
            }
        }

        checkAuth();

    }, []);

    // LOGOUT
    const handleLogout = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/auth/logout-user",
                {
                    method: "POST",
                    credentials: "include"
                }
            );

            if (response.ok) {

                setIsLogin(false);

                navigate("/login");
            }

        } catch (error) {
            console.log(error.message);
        }
    }

    return (
        <>

            {/* TOP BAR */}
            <div className='topdiv'>
                Free Game Access Worldwide |
                <span className='red'>
                    New Players Get 20% Bonus Rewards
                </span>
                — Code: GAMER20
            </div>

            {/* NAVBAR */}
            <div className='Headline'>

                {/* LOGO */}
                <div className='partsofheadline1_Logo'>

                    <div className='thegamer'>
                        TheMixGamerWebsite
                    </div>

                    <div className='freegames'>
                        The Free Games on Website
                    </div>

                </div>

                {/* NAV LINKS */}
                <div className='partsofheadline2_paths'>

                    <Link to={"/"}>
                        <div className='partsofpaths'>
                            <FaHome />
                            Home
                        </div>
                    </Link>

                    <Link to={"/details"}>
                        <div className='partsofpaths'>
                            <TbListDetails />
                            Details
                        </div>
                    </Link>

                </div>

                {/* RIGHT SIDE */}
                <div className='partsofheadline3_contact'>

                    {/* SEARCH */}
                    <div className="search-box">

                        <input
                            type="text"
                            placeholder="Search Games..."
                        />

                        <div className='search_icon'>
                            <FaSearch size={18} />
                        </div>

                    </div>

                    {/* PROFILE */}
                    <div className='profileWrapper'>

                        <div
                            className='login1'
                            onClick={() => setShowMenu(!showMenu)}
                        >

                            <MdManageAccounts size={26} />

                            <span className='tooltip'>
                                Your Account
                            </span>

                        </div>

                        {
                            showMenu && (

                                <div className='dropdownMenu'>

                                    {
                                        !isLogin ? (
                                            <>

                                                <Link to={"/login"}>
                                                    <div className='dropItem'>
                                                        <FiLogIn />
                                                        Login
                                                    </div>
                                                </Link>

                                                <Link to={"/register"}>
                                                    <div className='dropItem'>
                                                        <MdManageAccounts />
                                                        Register
                                                    </div>
                                                </Link>

                                            </>
                                        ) : (

                                            <div
                                                className='dropItem logoutBtn'
                                                onClick={handleLogout}
                                            >
                                                <FiLogOut />
                                                Logout
                                            </div>

                                        )
                                    }

                                </div>
                            )
                        }

                    </div>

                </div>

            </div>

        </>
    )
}

export default Headers