import React from 'react';
import Path from "../Consular_Services/Path";
import "./Contact_content.css";

function Contact_content() {
  return (
    <div className="contact-content">
      <div className="upper-contact">
        <Path finalItem="Contact Us" />
        <h1>Contact Us</h1>
      </div>
      <div className="main-content-contact">
        <div className="left-content">
          <h3>Emergency Helpline:</h3>
          <p>2194942629494</p>
          <h3>Staff Number #1</h3>
          <p>Name: John Doe</p>
          <p>Tel: 123-456-7890</p>
          <p>Email: john.doe@example.com</p>
          <h3>Staff Number #2</h3>
          <p>Name: Jane Smith</p>
          <p>Tel: 098-765-4321</p>
          <p>Email: jane.smith@example.com</p>
          <h3>Staff Number #3</h3>
          <p>Name: Bob Johnson</p>
          <p>Tel: 567-890-1234</p>
          <p>Email: bob.johnson@example.com</p>
        </div>
        <div className="right-content">
          <h3>Address:</h3>
          <p>26, Poorvi Marg, Block F, Vasant Vihar, New Delhi, Delhi 110057</p>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14017.031958988855!2d77.1430407!3d28.5620147!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1daf1d7a1479%3A0xc5fcb61ccc23394a!2sEmbassy%20of%20The%20Republic%20of%20South%20Sudan-New%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1718611109110!5m2!1sen!2sin" 
            allowfullscreen="" 
            loading="lazy"
            width="60rem">
          </iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact_content;
