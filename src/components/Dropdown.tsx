'use client';
import { deleteCookie } from 'cookies-next/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';






const Dropdown = () => {
    const router = useRouter();

    const logoutHendler = () => {
        deleteCookie('token');
        router.push('/auth/sign-in');
    }

    return (
        <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><Link href='/dashboard'>Dashboard</Link></li>
            <li><Link href='/dashboard/profile'>Profile</Link></li>
            <li onClick={logoutHendler} className='ml-3 text-red-500 cursor-pointer'>Log out</li>
        </ul>
    );
};

export default Dropdown;