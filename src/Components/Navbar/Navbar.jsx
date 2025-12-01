import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import "./Navbar.css";
import flag_india from '../../Assets/india_flag.png';
import flag_macedonia from '../../Assets/SS Flag.png';
import logo from '../../Assets/Emblem.png';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isOpen && !event.target.closest('.nav-logo') && !event.target.closest('.hamburger-wrapper') && !event.target.closest('.listItems')) {
                setIsOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="nav">
            <div className="upper-nav"></div>
            <div className="middle-nav">
                <div className="hamburger-wrapper" onClick={toggleMenu}>
                    <div className={`hamburger ${isOpen ? 'open' : ''}`}>
                        <div className="bar1"></div>
                        <div className="bar2"></div>
                        <div className="bar3"></div>
                    </div>
                </div>
                <div className="nav-logo">
                    <div className="logo">
                        <img src={logo} alt="Logo" />
                    </div>
                    <div className="nav-text">
                        EMBASSY OF THE REPUBLIC OF SOUTH SUDAN
                        <div className="in-india">in India</div>
                    </div>
                    <div className="flags">
                        <img src={flag_india} alt="Indian Flag" />
                        <img src={flag_macedonia} alt="Macedonian Flag" />
                    </div>
                </div>
            </div>
            <div className={`listItems ${isOpen ? 'open' : ''}`}>
                <ul>
                    <li className='items'><Link to="/" onClick={toggleMenu}>Home</Link></li>
                    <li className='items'><Link to="/biletral_relation" onClick={toggleMenu}>Biletral Relations</Link></li>
                    <li className='items'><Link to="/consular_services" onClick={toggleMenu}>Consular Services</Link></li>
                    <li className='items'><Link to="/notarial_services" onClick={toggleMenu}>Notarial Services</Link></li>
                    <li className='items'><Link to="/media" onClick={toggleMenu}>Media</Link></li>
                    <li className='items'><Link to="/education" onClick={toggleMenu}>Education</Link></li>
                    <li className='items'><Link to="/faqs" onClick={toggleMenu}>FAQs</Link></li>
                    <li className='items'><Link to="/contact" onClick={toggleMenu}>Contact Us</Link></li>
                </ul>
            </div>
        </div>
    );
}

export default Navbar;
