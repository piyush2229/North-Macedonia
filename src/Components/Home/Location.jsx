import React from 'react';
import './Location.css';

function Location() {
  return (
    <div className="location">
        <div className="location-text">
            Location
        </div>
        <iframe 
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14017.031958988855!2d77.1430407!3d28.5620147!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1daf1d7a1479%3A0xc5fcb61ccc23394a!2sEmbassy%20of%20The%20Republic%20of%20South%20Sudan-New%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1718611109110!5m2!1sen!2sin" 
        allowFullScreen="" 
        loading="lazy" 
        className="map-iframe"
      >
      </iframe>
    </div>
  )
}
export default Location;
