import React from 'react';
import Photos_card from './Photos/Event/Photos_card';
import Path from './Path';
import MediaNav from './MediaNav';
import "./EventPhotos.css"
import image1 from "../../Assets/image 7.png"
import image2 from "../../Assets/image 11.png"
import image3 from "../../Assets/ssimg1.jpg"
import image4 from "../../Assets/ssimg2.jpg"

function EventPhotoGallery() {
  const sampleImages = [
    image1, image2, image3, image4
  ];

  return (
    <div className='event-photo'>
      <div className="upper-content-event-photo">
        <div className="event-photo-text-what">
          <Path finalterm="Media"></Path>
          <div className="media-text-what-text">
            Event/Photo Gallery 
          </div>
        </div>
      </div>
      <div className="lower-content-event-photo">
        <div className="cards-total-event">
          <div className="cards-event">
            <Photos_card date="12 June 2023" text="First Event" images={sampleImages} />
          </div>
          <div className="cards-event">
            <Photos_card date="13 June 2023" text="Second Event" images={sampleImages} />
          </div>
          <div className="cards-event">
            <Photos_card date="14 June 2023" text="Third Event" images={sampleImages} />
          </div>
          <div className="cards-event">
            <Photos_card date="15 June 2023" text="Fourth Event" images={sampleImages} />
          </div>
        </div>
        <div className="media-nav-event">
          <MediaNav />
        </div>
      </div>
    </div>
  );
}

export default EventPhotoGallery;
