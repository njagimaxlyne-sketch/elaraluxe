import React from 'react'
import { Link } from 'react-router-dom'


 const Navbar = () => {
    return (
        <div className='row'>
            <nav className='navbar navbar-expand-md navbar-light bg-light'>
                <Link to={'/'} className='navbar-brand'>Elara Luxe</Link>
                <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='navbarcollapse'>
                    <span className='navbar-toggler-icon'></span>
                </button>
                {/* collapsible content */}
                <div className='collapse navbar-collapse' id='navbarcollapse'>
                    <div className='navbar-nav li-nk'>
                        <Link to={"/"} className='nav-link active'>Home</Link>
                        <Link to={"/addproduct"} className='nav-link'>Add product</Link>
                        <Link to={"/signin"} className='nav-link'>Signin</Link>
                        <Link to={"/signup"} className='nav-link'>Signup</Link>

                    </div>

                </div>

            </nav>

        </div>
    )
}

export default Navbar