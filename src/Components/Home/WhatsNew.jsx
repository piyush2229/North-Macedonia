import React from 'react';
import What_new_card from '../../Components/Home/What_new_card';
import "./WhatsNew.css";
import sample from "../../Assets/image 9.png";
import sample1 from "../../Assets/image 10.png";
import sample2 from "../../Assets/image 11.png";
import sample3 from "../../Assets/image1.png";
import { Link } from 'react-router-dom';

const WhatsNew = () => {
    return (
        <div className="what-new-container">
            <div className="text-what">
                What's new
            </div>
            <div className="cards">
                <What_new_card text="Lorem ipsum dolor sit amet, consectetur adipiscing elit." image={sample} releaseDate="2024-06-15" />
                <What_new_card text="Lorem ipsum dolor sit amet, consectetur adipiscing elit." image={sample1} releaseDate="2024-06-16" />
                <What_new_card text="Lorem ipsum dolor sit amet, consectetur adipiscing elit." image={sample2} releaseDate="2024-06-17" />
                <What_new_card text="Lorem ipsum dolor sit amet, consectetur adipiscing elit." image={sample3} releaseDate="2024-06-18" />
            </div>
            <div className="button">
                <Link to="/media/press-releases">
                <button className='button-read-more'>
                    Show More
                </button>
                </Link>
            </div>
        </div>


        
    );
};

export default WhatsNew;
