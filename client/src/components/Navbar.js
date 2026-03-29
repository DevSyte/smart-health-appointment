// client/src/components/Navbar.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaHeartbeat } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [click, setClick] = useState(false);
    const handleClick = () => setClick(!click);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <FaHeartbeat className="navbar-icon" />
                    SmartHealth
                </Link>
                <div className="menu-icon" onClick={handleClick}>
                    {click ? <FaTimes /> : <FaBars />}
                </div>
                <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="/" className="nav-link" onClick={handleClick}>
                            Home
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/doctors" className="nav-link" onClick={handleClick}>
                            Doctors
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/appointment" className="nav-link" onClick={handleClick}>
                            Book Appointment
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;