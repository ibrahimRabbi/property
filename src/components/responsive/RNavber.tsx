
import Image from 'next/image';
import React from 'react';
import logo from '../../../public/logo.svg'
import { Bell, Crown, Menu } from 'lucide-react';
import Sidebar from '../Sidebar';

const RNavber = () => {
    return (
        <nav className='bg-white lg:hidden shadow-[0_2px_8px_rgba(0,0,0,0.05)] fixed top-0 w-full py-2 px-4 z-50 '>
            <div className='flex items-center justify-between'>
                <Image alt='logo' src={logo} width={60} height={60} />
                <label htmlFor="my-drawer-1" ><Menu className='w-8 ' /></label>
            </div>
            <Sidebar />
        </nav>
    );
};

export default RNavber;