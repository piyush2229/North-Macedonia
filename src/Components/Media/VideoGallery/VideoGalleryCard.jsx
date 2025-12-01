import React from 'react';
import './Card-Video.css';

const VideoGalleryCard = ({ date, text, channel }) => {
  return (
    <div className="card-video">
      <div className="card-content-upper">
        <iframe 
       src="https://www.youtube.com/embed/fPk6Eimlkgc?si=zHwRt9fT8cvj2CVq" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen>
        </iframe>
      </div>
      <div className="card-content-lower">
        <div className="card-date">{date}</div>
        <hr />
        <div className="card-channel">Published by: {channel}</div> 
        <div className="card-text">{text}</div> 
      </div>
    </div>
  );
};

export default VideoGalleryCard;
