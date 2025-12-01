import React from 'react';
import TitleText from '../../Components/TitleText';
import imageService from '../../assets/service.png'

const OurService = () => {
    return (
        <div className='bg-secondary rounded-4xl py-40 px-25'>
            <div>
                <TitleText
                text='Our Service'
                description='Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.'
                titleClass='text-white'
                descriptionClass='text-[#ffffffd5]'
                center
                ></TitleText>
            </div>
            <div className='grid grid-cols-3 gap-6 *:hover:bg-primary *:transition-all'>
                <div className='p-8 *:p-2   bg-[#FFFF] text-center flex flex-col items-center justify-center rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Booking Pick & Drop</h4>
                     <p className='text-[16px]/[26px] text-accent'>We deliver parcels within 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4-6 hours from pick-up to drop-off.</p>
                     </div>
                <div className='p-8 *:p-2  bg-[#FFFF] text-center flex flex-col items-center justify-center  rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Nationwide Delivery</h4>
                     <p className='text-[16px]/[26px] text-accent'>We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48-72 hours.</p>
                     </div>
                <div className='p-8 *:p-2  bg-[#FFFF] text-center flex flex-col items-center justify-center rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Fulfillment Solution</h4>
                     <p className='text-[16px]/[26px] text-accent'>We also offer customized service with inventory management support, online order processing, packaging, and after sales support.</p>
                     </div>
                <div className='p-8 *:p-2  bg-[#FFFF] text-center flex flex-col items-center justify-center rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Cash on Home Delivery</h4>
                     <p className='text-[16px]/[26px] text-accent'>100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.</p>
                     </div>
                <div className='p-8 *:p-2  bg-[#FFFF] text-center flex flex-col items-center justify-center rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Corporate Service / Contract In Logistics</h4>
                     <p className='text-[16px]/[26px] text-accent'>Customized corporate services which includes warehouse and inventory management support.</p>
                     </div>
                <div className='p-8 *:p-2  bg-[#FFFF] text-center flex flex-col items-center justify-center rounded-2xl'>
                     <img src={imageService} alt="" />
                     <h4 className='text-2xl text-secondary font-bold'>Parcel Return</h4>
                     <p className='text-[16px]/[26px] text-accent'>Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.</p>
                     </div>
            </div>
        </div>
    );
};

export default OurService;