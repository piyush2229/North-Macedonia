import React, { useState } from 'react';
import './Card.css';

const Photos_card = ({ date, text, images }) => {
  const [showGallery, setShowGallery] = useState(false);

  const handleCardClick = () => {
    setShowGallery(true);
  };

  const handleCloseGallery = () => {
    setShowGallery(false);
  };

  const getRandomImages = (images, count) => {
    const shuffled = [...images].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const randomImages = getRandomImages(images, 3);
  console.log('Random Images:', randomImages);

  return (
    <div className='photo-div'>
      <div className="photo-card" onClick={handleCardClick}>
        <div className="photo-card-images">
          {randomImages.map((image, index) => (
            <div
              key={index}
              className={`photo-card-image layered-image`}
              style={{ backgroundImage: `url(${image})`, zIndex: index, opacity:1 }}
            >
            </div>
          ))}
        </div>
        <div className="photo-card-content">
          <div className="card-text">{text}</div>
          <div className="gallery-icon">
            <span>View Gallery</span>
          </div>
        </div>
      </div>

      {showGallery && (
        <div className="photo-gallery-overlay" onClick={handleCloseGallery}>
          <div className="photo-gallery" onClick={(e) => e.stopPropagation()}>
            {images.map((image, index) => (
              <img key={index} src={image} alt={`Gallery ${index}`} className="gallery-image" />
            ))}
            <button className="close-gallery" onClick={handleCloseGallery}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Photos_card;
