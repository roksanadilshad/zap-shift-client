import React from 'react';
import marchent from '../../assets/be-a-merchant-bg.png'
import TitleText from '../../Components/TitleText';
import marchent2 from '../../assets/location-merchant.png';

const Priority = () => {
    return (
        <div  style={{ backgroundImage: `url(${marchent})` }} className='bg-secondary  rounded-2xl mb-25 py-40 px-20 bg-cover bg-center h-64  flex justify-between items-center'>
            <div className='flex justify-between items-center'>

            <div className=''>
                <TitleText
                text='Merchant and Customer Satisfaction is Our First Priority
                '
                description='We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.'
                titleClass='text-white'
                descriptionClass='text-[#ffffffd5]'
                
                ></TitleText>

                <div className="flex  gap-4">
                                <a className="btn px-6 py-6 btn-primary text-black text-xl rounded-4xl">Become a Merchant</a>
                                <a className="btn rounded-xl px-6 py-6 text-xl">Earn with ZapShift Courier</a>
                              </div>
            </div>
            <div>
                <img src={marchent2} alt="" />
            </div>
            </div>
        </div>
    );
};

export default Priority;