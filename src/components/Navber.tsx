import Image from 'next/image';
import React from 'react';
import logo from '../../public/logo.svg'
import Link from 'next/link';
import getMyProfile from '@/lib/getMyProfile';
import { Bell, Crown } from 'lucide-react';
import { deleteCookie } from 'cookies-next/client';
import Dropdown from './Dropdown';
 

const Navber = async () => {
    const myProfile = await getMyProfile();
  
    
    return (
        <div className="bg-white w-full shadow-[0_2px_8px_rgba(0,0,0,0.05)] hidden lg:flex fixed top-0 left-0 z-50">

            <nav className="flex items-center justify-between w-[80%] mx-auto py-2">
                <Link href='/'><Image width={65} height={65} alt="logo" src={logo} /></Link>
                <ul className="flex items-center gap-20 text-xl text-black">
                    <li><Link href='/'>Home</Link></li>
                    <li><Link href='/about-us'>About Us</Link></li>
                    <li><Link href='/frequent-question'>FAQ</Link></li>
                </ul>
                {
                    myProfile?.data ?
                        <div className='flex items-center gap-1'>
                            <Link href='/subscription'><Crown className='size-9 cursor-pointer hover:text-zinc-800 mr-6 bg-amber-200 p-2 rounded-full text-amber-600' /></Link>
                            <Link href='/dashboard/notification'><Bell className='size-9 cursor-pointer hover:text-zinc-800 mr-6 bg-green-200 p-2 rounded-full text-green-700' /></Link>
                            

                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button">
                                    <div className='flex items-center gap-2 cursor-pointer'>
                                        <img
                                            src={myProfile?.data?.profileImage || 'https://res.cloudinary.com/dymnrefpr/image/upload/v1757822614/qzvkz2mczodyvwasqtlk.jpg'}
                                            alt="Profile"
                                            className="rounded-full object-cover w-12 h-12 hover:scale-105 ring-2 ring-amber-200 hover:ring-amber-400 transition-transform duration-300"
                                        />
                                        <div>
                                            <p className='text-[14px] text-zinc-800 hover:text-zinc-950 hover:scale-105'>{myProfile?.data?.name}</p>
                                            <div className='text-zinc-500 text-sm hover:text-zinc-700 flex gap-1 items-center'>
                                                <p className='text-lime-600 uppercase font-medium'>{myProfile?.data?.role}</p>
                                                 <p>-{myProfile?.data?.refCode}</p>
                                                 </div>
                                        </div>
                                    </div>
                                </div>
                               <Dropdown/>
                            </div>
                        </div> : <Link href='/auth/sign-in'>
                            <button className="bg-[#0EA800] text-sm cursor-pointer text-white py-3 w-48 rounded-3xl">
                                Sign In Now -
                            </button>
                        </Link>
                }
            </nav>
        </div>

    );
};


export default Navber;