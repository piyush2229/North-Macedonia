import React, { useState } from 'react';
import "./press_card.css";

function Press_cards({ heading, text, date, image }) {
    const [isClicked, setIsClicked] = useState(false);

    const handleClick = () => {
        setIsClicked(!isClicked);
    };

    return (
        <div className={`press-container ${isClicked ? "clicked" : ""}`} onClick={handleClick}>
            <div className="press-photo">
                <img src={image} alt="Press" className="press-image" />
            </div>
            <div className="press-content">
                <h3 className="press-heading">{heading}</h3>
                <div className="date-press">{date}</div>
                <div className="texts-press">{text}</div>
            </div>
        </div>
    );
}

export default Press_cards;
