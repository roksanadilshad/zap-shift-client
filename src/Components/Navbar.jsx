import React from 'react';
import Logo from './Logo';
import { NavLink } from 'react-router';
import { FaArrowAltCircleRight, FaArrowRight } from 'react-icons/fa';
import { IoMdArrowUp } from 'react-icons/io';

const Navbar = () => {
    const links = <>
    <li><NavLink to='/'>Services</NavLink> </li>
    <li><NavLink to='/'>Coverage</NavLink> </li>
    <li><NavLink to='/'>About Us</NavLink> </li>
    <li><NavLink to='/'>Pricing</NavLink> </li>
    <li><NavLink to='/'>Be a Rider</NavLink> </li>
    </>
    
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><Logo></Logo></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {links}
    </ul>
  </div>
  <div className="navbar-end gap-4">
    <a className="btn">Sign In</a>
    <div className='flex items-center '>
    <a className="btn btn-primary text-black">Be a rider</a>
    <IoMdArrowUp className='rotate-46  p-1 bg-black text-primary rounded-full text-4xl'></IoMdArrowUp>
    </div>
  </div>
</div>
        </div>
    );
};

export default Navbar;