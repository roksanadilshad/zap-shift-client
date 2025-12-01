import React from 'react';
import Banner from './Banner';
import HowItWOrks from './HowItWOrks';
import OurService from './OurService';
import Features from './Features';


const Homepage = () => {
    return (
        <div>
            <Banner></Banner>
            <HowItWOrks></HowItWOrks>
            <OurService></OurService>
            <Features></Features>
        </div>
    );
};

export default Homepage;