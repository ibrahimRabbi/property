'use client'
import { useGetMyProfileQuery } from '@/redux/baseApi';
import { deleteCookie } from 'cookies-next/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { FaCrown } from 'react-icons/fa';



const Sidebar = () => {
    const { data: myProfile } = useGetMyProfileQuery({})
    const router = useRouter();

    const logoutHendler = () => {
        deleteCookie('token');
        router.push('/auth/sign-in')
    }

    return (
        <div className="drawer">
            <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />

            <div className="drawer-side z-50">
                <label htmlFor="my-drawer-1" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="menu bg-base-200 min-h-full w-64 sm:w-72 md:w-80 p-0 flex flex-col">

                    {/* Profile Section - Only visible when logged in */}
                    {myProfile?.data && (
                        <div className="bg-[#0EA800] p-6 text-white">
                            <Link href='/dashboard/profile'>
                                <div className="flex flex-col items-center text-center">
                                    {/* Profile Image */}
                                    <div className="avatar mb-3">
                                        <div className="w-20 h-20 rounded-full ring ring-white ring-offset-2">
                                            <img
                                                src={myProfile?.data?.profileImage || "https://i.pravatar.cc/150?img=12"}
                                                alt="Profile"
                                            />
                                        </div>
                                    </div>

                                    {/* Name */}
                                    <h3 className="text-lg font-semibold flex items-center gap-1.5">
                                        {myProfile?.data?.name || 'John Doe'}
                                        <FaCrown className='size-5 text-amber-400' />
                                    </h3>

                                    {/* Email */}
                                    <p className="text-sm text-white/90 mt-1">
                                        {myProfile?.data?.email || 'john.doe@example.com'}
                                    </p>
                                </div>
                            </Link>
                        </div>
                    )}

                    {/* Menu Items - Middle (scrollable if needed) */}
                    <ul className="flex-1 overflow-y-auto space-y-3 p-4">
                        <li className="hover:text-[#2ecc71] transition cursor-pointer">
                            <Link href='/'>Home</Link>
                        </li>

                        {myProfile?.data && (
                            <>
                                <li className="hover:text-[#2ecc71] transition cursor-pointer">
                                    <Link href='/dashboard'>Quick Overview</Link>
                                </li>
                                <li className="hover:text-[#2ecc71] transition cursor-pointer">
                                    <Link href='/dashboard/all-reference'>All Refers</Link>
                                </li>
                                <li className="hover:text-[#2ecc71] transition cursor-pointer">
                                    <Link href='/dashboard/connected-list'>Connected List</Link>
                                </li>
                                <li className="hover:text-[#2ecc71] transition cursor-pointer">
                                    <Link href='/dashboard/profile'>My Profile</Link>
                                </li>
                                <li className="hover:text-[#2ecc71] transition cursor-pointer">
                                    <Link href='/dashboard/notification' className="flex items-center gap-2">
                                        Notification
                                        <span className="bg-red-600 text-white text-[10px] font-semibold rounded-full px-1.5 py-0.5 leading-none">
                                            1
                                        </span>
                                    </Link>
                                </li>
                            </>
                        )}

                        <li className="hover:text-[#2ecc71] transition cursor-pointer">
                            <Link href='/about-us'>About Us</Link>
                        </li>
                        <li className="hover:text-[#2ecc71] transition cursor-pointer">
                            <Link href='/frequent-question'>FAQ</Link>
                        </li>
                    </ul>

                    {/* Login/Logout Button - Bottom */}
                    <div className="p-4 border-t border-gray-300">
                        {myProfile?.data ? (
                            // Logout Button - When logged in
                            <button onClick={logoutHendler} className="btn btn-error w-full text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Logout
                            </button>
                        ) : (
                            // Login Button - When not logged in
                            <Link href='/auth/sign-in'>
                                <button className="btn btn-success w-full text-white bg-[#0EA800] hover:bg-[#0c8f00] border-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                    </svg>
                                    Login
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;