import React, { useState } from 'react';
import Path from "../Components/Consular_Services/Path";
import Option from "../Components/Media/Option";
import MediaNav from "../Components/Media/MediaNav";
import PressRelease from "../Components/Media/PressRelease_Media";
import EventPhotoGallery from "../Components/Media/EventPhotoGallery";
import VideoGallery from "../Components/Media/VideoGallery";
import './Media.css';

function Media() {
  const [selectedOption, setSelectedOption] = useState(null);

  const renderContent = () => {
    switch (selectedOption) {
      case "Press Releases":
        return (
          <>
            <Path finalItem="Press Releases" />
            <PressRelease />
          </>
        );
      case "Event/Photo Gallery":
        return (
          <>
            <Path finalItem="Event/Photo Gallery" />
            <EventPhotoGallery />
          </>
        );
      case "Video Gallery":
        return (
          <>
            <Path finalItem="Video Gallery" />
            <VideoGallery />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="media-container">
      <Path finalItem="Media" />
      <Option onSelect={setSelectedOption} />
      {renderContent()}
    </div>
  );
}

export default Media;
