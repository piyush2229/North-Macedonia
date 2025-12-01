import React from 'react';
import { useNavigate } from 'react-router-dom';
import icon from "../../Assets/Bilteral_relation/Icon.png";
import arrow from '../../Assets/Bilteral_relation/arrow.png';
import './Option_card.css';

function Option_card({ text }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    switch (text) {
      case "Press Releases":
        navigate('/media/press-releases');
        break;
      case "Event/Photo Gallery":
        navigate('/media/event-photo-gallery');
        break;
      case "Video Gallery":
        navigate('/media/video-gallery');
        break;
      default:
        break;
    }
  };

  return (
    <div className="media-option-card" onClick={handleCardClick}>
      <img src={icon} alt="icon" />
      <div className="media-option-text">
        {text}
      </div>
      <hr />
      <div className="media-img-arrow">
        <img src={arrow} alt="arrow" />
      </div>
    </div>
  );
}

export default Option_card;
