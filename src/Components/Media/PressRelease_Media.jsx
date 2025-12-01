import React from 'react';
import Press_cards from '../../Components/Media/Press_Release/Press_cards';
import "./PressRelease_media.css";
import MediaNav from '../Media/MediaNav';
import Path from "./Path";
import sample from "../../Assets/svg3.png"; 
import sample1 from "../../Assets/svg1.png"; 
import sample2 from "../../Assets/svg2.png"; 
import sample3 from "../../Assets/svg3.png"; 

const PressRelease = () => {
    return (
        <div className="media-press-page">
            <div className="media-text-what">
                <Path finalterm="Media" />
                <div className="media-text-what-text">
                    Press Release
                </div>
            </div>
            <div className="main-press-content">
                <div className="cards-media"> 
                    <div className="media-press">
                        <Press_cards heading="Press Release 1" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et." date="15 February 2024" image={sample} />
                        <Press_cards heading="Press Release 2" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et." date="15 February 2024" image={sample1} />
                    </div>
                    <div className="diff-width-card">
                        <Press_cards heading="Press Release 3" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et. " date="15 February 2024" image={sample2} />
                        <Press_cards heading="Press Release 4" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et." date="15 February 2024" image={sample3} />
                        <Press_cards heading="Press Release 5" text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et." date="15 February 2024" image={sample} />
                    </div>
                </div>
                <div className="nav-media-cards">
                    <MediaNav />
                </div>
            </div>
        </div>
    );
};

export default PressRelease;
