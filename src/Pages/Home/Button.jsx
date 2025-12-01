import React from 'react';
import { IoMdArrowUp } from 'react-icons/io';

const Button = () => {
    return (
        <div>
            <div className="flex gap-4 relative -top-30  left-15">
                <div className='flex items-center '>
                <a className="btn px-6 py-6 btn-primary text-black text-xl rounded-4xl">Track Your Parcel</a>
                <IoMdArrowUp className='rotate-46  p-1 bg-black text-primary rounded-full text-5xl'></IoMdArrowUp>
                </div>
                <a className="btn rounded-xl px-6 py-6 text-xl">Be a Rider</a>
              </div>
        </div>
    );
};

export default Button;