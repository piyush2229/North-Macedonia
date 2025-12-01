import React from 'react';
import './MoveText.css';

function Move_text() {
    const text = [
        "The Embassy will be closed from 17th-18th June 2024 in observance of Eid.",
        "The Embassy will provide you important information about Visa Information"
    ];

    return (
        <div className="moving-text-container">
            <div className="moving-text">
                {text.map((item, index) => (
                    <span key={index} className="moving-text-item">** {item}  </span>
                ))}
            </div>
        </div>
    );
}

export default Move_text;
