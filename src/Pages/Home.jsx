import React from 'react';
import SvgCarousel from '../Components/Home/Img_Container';
import AmbassadorInfo from '../Components/Home/AmbassInfo';
import WhatsNew from '../Components/Home/WhatsNew';
import PressRelease from '../Components/Home/PressRelease';
import "../../src/Components/Home/Home.css";
import Location from '../Components/Home/Location';
import Move_text from '../Components/Home/Move_text';

const Home = () => {
    return (
        <div className="home">
            <Move_text/>
            <SvgCarousel />
            <AmbassadorInfo />
            <Location />
            <WhatsNew />
            <PressRelease />
            
        </div>
    );
};

export default Home;
