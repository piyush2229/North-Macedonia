import React from 'react';
import { useNavigate } from 'react-router-dom';
import icon from "../../Assets/Bilteral_relation/Icon.png";
import arrow from '../../Assets/Bilteral_relation/arrow.png'
import './Option_card.css';

function Option_card({ text, content }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/consular_services/detail', { state: { text, content } });
  };

  return (
    <div className="option-card" onClick={handleClick}>
      <img src={icon} alt="icon" className="option-icon" />
      <div className="option-text">
        {text}
      </div>
      <hr className="option-divider" />
      <div className="img-arrow">
        <img src={arrow} alt="arrow" />
      </div>
    </div>
  );
}

export default Option_card;
