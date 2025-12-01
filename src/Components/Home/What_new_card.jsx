import React from 'react';
import "./what_new_card.css";

function What_new_card(props) {
    return (
        <div className="what-container">
            <div className="what-left">
                <img src={props.image} alt="Sample" className="what-image" />
            </div>
            <div className="what-right">
                <p className="release-date">{props.releaseDate}</p>
                {props.text}
            </div>
        </div>
    );
}

export default What_new_card;
