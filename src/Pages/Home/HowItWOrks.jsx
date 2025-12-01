import React from 'react';
import image1 from '../../assets/bookingIcon.png'


const HowItWOrks = () => {
    return (
        <div className='w-11/12 mx-auto text-left py-25'>
            <h2 className='font-extrabold text-3xl text-secondary pb-10'>How It Works</h2>
            <div className=' flex justify-center items-center gap-6 *:rounded-2xl'>
            <div className='p-8 *:p-2  bg-[#ffffffd5]'>
                <img src={image1} alt="" />
                <h4 className='text-xl text-secondary font-bold'>Booking Pick & Drop</h4>
                <p className='text-[16px]/[26px] text-accent'>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div className='p-8 *:p-2 bg-[#ffffffd5]'>
                <img src={image1} alt="" />
                <h4 className='text-xl text-secondary font-bold'>Booking Pick & Drop</h4>
                <p className='text-[16px]/[26px] text-accent'>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div className='p-8 *:p-2 bg-[#ffffffd5]'>
                <img src={image1} alt="" />
                <h4 className='text-xl text-secondary font-bold'>Booking Pick & Drop</h4>
                <p className='text-[16px]/[26px] text-accent'>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div className='p-8 *:p-2 bg-[#ffffffd5]'>
                <img src={image1} alt="" />
                <h4 className='text-xl text-secondary font-bold'>Booking Pick & Drop</h4>
                <p className='text-[16px]/[26px] text-accent'>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            </div>
        </div>
    );
};

export default HowItWOrks;