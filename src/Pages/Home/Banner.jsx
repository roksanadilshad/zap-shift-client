import React from 'react';
import { Carousel } from 'react-responsive-carousel'; 
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannerImg1 from '../../assets/banner/banner1.png'
import bannerImg2 from '../../assets/banner/banner2.png'
import bannerImg3 from '../../assets/banner/banner3.png'
import Button from './Button';

const Banner = () => {
    return (
        <div>
            <Carousel autoPlay={true}
            infiniteLoop={true}>
                <div>
                    <img src={bannerImg1} />
                     <Button></Button>
                    
                </div>
                <div>
                    <img src={bannerImg2} />
                     <Button></Button>
                </div>
                <div>
                    <img src={bannerImg3} />
                     <Button></Button>
                </div>
            </Carousel>
           
            
        </div>
    );
};

export default Banner;