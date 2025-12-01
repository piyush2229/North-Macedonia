import React, { useState, useEffect } from 'react';
import svg1 from "../../Assets/ssimg1.jpg";
import svg2 from "../../Assets/ssimg2.jpg";
import svg3 from "../../Assets/image 7.png";
import "./SvgCarousel.css";

const Img_Conatiner=() => {
    const [activeIndex, setActiveIndex] = useState(0);
    const images = [svg1, svg2,svg3];
    const texts = [
        "In the news: South Sudan's new coalition government - third time lucky?",
        "India, South Sudan hold Foreign Office Consultations in Delhi",
        "Things to Do in Joba and South Sudan"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="svg-container">
            {images.map((image, index) => (
                <React.Fragment key={index}>
                    <img
                        src={image}
                        alt={`SVG ${index + 1}`}
                        className={index === activeIndex ? "svg active" : "svg"}
                    />
                    <div className={index === activeIndex ? "text-container active" : "text-container"}>
                        <p className="text">{texts[index]}</p>
                    </div>
                </React.Fragment>
            ))}
        </div>
    );
};

export default Img_Conatiner;
