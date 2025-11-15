'use client';
import { useGetAllNotificationQuery } from '@/redux/baseApi';
import { deleteCookie } from 'cookies-next/client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { ReactNode } from 'react';



const layout = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const { data } = useGetAllNotificationQuery({})


    const logoutHendler = () => {
        deleteCookie('token');
        router.push('/auth/sign-in');
        // window.location.reload();
    }

    // Helper function to check if route is active
    const isActive = (path: string) => {
        if (path === '/dashboard') {
            return pathname === '/dashboard';
        }
        return pathname.startsWith(path);
    };

    // Menu items configuration
    const menuItems = [
        { label: 'Quick Overview', path: '/dashboard' },
        { label: 'All Refers', path: '/dashboard/all-reference' },
        { label: 'Connected List', path: '/dashboard/connected-list' },
        { label: 'My Profile', path: '/dashboard/profile' },
        { label: 'Notification', path: '/dashboard/notification', badge: data?.data?.length },
    ];

    return (
        <div className='w-full px-4 md:px-6 lg:px-0 lg:w-[80%] mx-auto lg:mt-36 mt-28 min-h-screen'>
            <div className='flex flex-col lg:flex-row items-start gap-6 lg:gap-12'>
                {/* Desktop Sidebar */}
                <aside className="w-full lg:w-[280px] hidden lg:block lg:sticky lg:top-28">
                    <ul className="space-y-4 lg:space-y-6 text-gray-700 font-medium text-base lg:text-lg">
                        {menuItems.map((item) => (
                            <li
                                key={item.path}
                                className={`transition cursor-pointer ${isActive(item.path)
                                        ? 'text-[#2ecc71] font-semibold'
                                        : 'hover:text-[#2ecc71]'
                                    }`}
                            >
                                <Link
                                    href={item.path}
                                    className={item.badge ? "flex items-center gap-5" : ""}
                                >
                                    {item.label}
                                    {item.badge !== undefined && item.badge !== null && (
                                        <span className="bg-red-600 text-white text-[10px] font-semibold rounded-full px-1.5 py-0.5 leading-none">
                                            {item.badge}
                                        </span>
                                    )}

                                </Link>
                            </li>
                        ))}
                        <li
                            onClick={logoutHendler}
                            className="hover:text-[#2ecc71] transition cursor-pointer"
                        >
                            Log Out
                        </li>
                    </ul>
                </aside>

                {/* Main Content */}
                <div className='w-full lg:w-[80%]'>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default layout;