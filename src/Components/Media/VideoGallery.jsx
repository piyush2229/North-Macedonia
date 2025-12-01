import React from 'react';
import Path from './Path';
import MediaNav from './MediaNav';
import VideoGalleryCard from './VideoGallery/VideoGalleryCard';
import "./VideoGallery.css"
function VideoGallery() {
  return (
    <div className='video-page'>
      <div className="upper-content-video">
      <div className="name-path-video">
                <Path finalterm="Media"></Path>
                <div className="media-text-what-text">
                    Video Gallery 
                </div>
      </div>
      </div>
      <div className="lower-content-video">
        <div className="cards-total-video">
        <div className="cards-video"><VideoGalleryCard date="12 June 2023" channel="Hello" text="first image" /></div>
        <div className="cards-video"><VideoGalleryCard date="12 June 2023" text="first image" /></div>
        <div className="cards-video"><VideoGalleryCard date="12 June 2023" text="first image" /></div>
        <div className="cards-video"><VideoGalleryCard date="12 June 2023" text="first image" /></div>
        </div>
        <div className="video-nav">
          <MediaNav/>
        </div>
      </div>
    </div>
  );
}

export default VideoGallery;

