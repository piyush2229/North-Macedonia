import React from 'react';
import phone from "../../Assets/phone.jpeg";
import email from "../../Assets/email.jpg";
import user_image from "../../Assets/Ambassador.png";
import "./AmbassadorInfo.css";

const AmbassInfo = () => {
    return (
        <div className="ambass_fill">
            <div className="left-ambass">
                <img src={user_image} alt="User" className="user-image" />
                <div className="right-left-ambass">
                    <p className='name-ambass'>Mr. Vishnu Kumar Sharma</p>
                    <div className="ambass-details">
                       
                        <p>Ambassador of India to South Sudan</p>
                        <br />
                        <img src={phone} alt="Phone" />+211-922458006
                        <br />
                        <img src={email} alt="Email" />amb.juba@mea.gov.in
                    </div>
                </div>
            </div>
            <div className="right-ambass">
                <div className="link1">
                    <a href="https://evisa.gov.ss/">Apply for South Sudan Visa <span>Online!</span></a>
                </div>
                <div className="link2">
                    <a href="https://www.ss.uwc.org/page/?title=How+to+Apply&pid=6224">Study in South Sudan</a>
                </div>
                <div className="link3">
                    <a href="https://mofaic.gov.ss/contact-us/">Emergency Contacts</a>
                </div>
            </div>
        </div>
    );
};

export default AmbassInfo;
