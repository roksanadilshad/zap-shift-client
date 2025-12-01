import React from 'react';
import liveTracking from '../../assets/live-tracking.png';
import safeDelivery from '../../assets/safe-delivery.png';


const Features = () => {
    return (
        <div className='py-25'>

        <div className='py-25 border-dashed border-y border-accent'>
            <div className='flex justify-center  rounded-2xl items-center p-6 gap-6 bg-[#ffffffe1] m-5'>
                <img src={liveTracking} alt="" />
                <div className='border-dashed border-l border-accent *:p-2 pl-6'>
                    <h4 className='text-2xl text-secondary font-extrabold'>Live Parcel Tracking</h4>
                    <p className='text-[16px]/[26px] text-accent'>Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.</p>
                </div>
            </div>
            <div className='flex justify-center  rounded-2xl items-center p-6 gap-6 bg-[#ffffffe1] m-5'>
                <img src={safeDelivery} alt="" />
                <div className='border-dashed border-l border-accent *:p-2 pl-6'>
                    <h4 className='text-2xl text-secondary font-extrabold'>100% Safe Delivery</h4>
                    <p className='text-[16px]/[26px] text-accent'>We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.</p>
                </div>
            </div>
            <div className='flex justify-center  rounded-2xl items-center p-6 gap-6 bg-[#ffffffe1] m-5'>
                <img src={safeDelivery} alt="" />
                <div className='border-dashed border-l border-accent *:p-2 pl-6'>
                    <h4 className='text-2xl text-secondary font-extrabold'>24/7 Call Center Support</h4>
                    <p className='text-[16px]/[26px] text-accent'>Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.</p>
                </div>
            </div>
        </div>
        </div>
    );
};

export default Features;