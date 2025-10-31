import React from 'react';
import styles from './_compo/wave.module.css'
import waveImage from '../../../../../public/wave.svg'
import Image from 'next/image';
import { Outfit } from 'next/font/google'

const outfit = Outfit({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
});


const steps = [
    {
        number: '01',
        title: 'Join the Network',
        points: [
            'Sign up, select your country, and complete your profile.',
            'Instantly receive a unique referral code.',
        ],
    },
    {
        number: '02',
        title: 'Connect with Agents',
        points: [
            'Share your referral code with other agents—or join using theirs.',
            'Build a trusted global network of partners.',
        ],
    },
    {
        number: '03',
        title: 'Refer & Track Deals',
        points: [
            'Create referrals for clients and send them to your connected agents.',
            'Track all deals at a time.',
        ],
    },
];


const page = () => {
    return (
        <div className='relative px-4 md:px-6 lg:px-4'>
            {/* Wave Image - Hidden on mobile, visible on lg and above */}
            <Image 
                className='hidden lg:block mx-auto mt-8 md:mt-10 lg:mt-14 w-full' 
                alt='wave' 
                src={waveImage} 
            />


            {/* Content - Relative on mobile, Absolute on desktop */}
            <div className='relative lg:absolute top-0 lg:top-12 xl:top-24 left-0 lg:left-1/2 lg:-translate-x-1/2 w-full px-0 md:px-8 lg:px-0 mt-8 lg:mt-0'>
                <div className='text-center mb-8 md:mb-12 lg:mb-20'>
                    <span className='text-sm md:text-base lg:text-lg'>Process Overview</span>
                    <p className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0EA800] font-semibold mt-2 md:mt-3 lg:mt-4'>How It Works</p>
                </div>
                
                <div className='flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-10 max-w-7xl mx-auto'>
                    {/* -------- Card 01 -------- */}
                    <div className="bg-white rounded-xl w-full sm:w-[90%] md:w-[400px] lg:w-[340px] xl:w-[400px] shadow-[0_4px_12px_rgba(0,0,0,0.06)] p-6 md:p-8 border border-gray-100 transition-all duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                        <div className={`${outfit.className} text-green-400 text-4xl md:text-5xl font-semibold mb-3 md:mb-4`}>01</div>
                        <h3 className="text-green-600 text-base md:text-lg font-semibold mb-3 md:mb-4">
                            Join the Network
                        </h3>
                        <ul className="space-y-2 text-gray-600 text-sm md:text-base leading-relaxed list-disc pl-5">
                            <li>Sign up, select your country, and complete your profile.</li>
                            <li>Instantly receive a unique referral code.</li>
                        </ul>
                    </div>

                    {/* -------- Card 02 -------- */}
                    <div className="bg-white rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] p-6 md:p-8 w-full sm:w-[90%] md:w-[400px] lg:w-[340px] xl:w-[400px] border lg:mt-12 xl:mt-20 border-gray-100 transition-all duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                        <div className={`${outfit.className} text-green-400 text-4xl md:text-5xl font-semibold mb-3 md:mb-4`}>02</div>
                        <h3 className="text-green-600 text-base md:text-lg font-semibold mb-3 md:mb-4">
                            Connect with Agents
                        </h3>
                        <ul className="space-y-2 text-gray-600 text-sm md:text-base leading-relaxed list-disc pl-5">
                            <li>
                                Share your referral code with other agents—or join using theirs.
                            </li>
                            <li>Build a trusted global network of partners.</li>
                        </ul>
                    </div>

                    {/* -------- Card 03 -------- */}
                    <div className="bg-white w-full sm:w-[90%] md:w-[400px] lg:w-[340px] xl:w-[400px] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] p-6 md:p-8 border border-gray-100 transition-all duration-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                        <div className={`${outfit.className} text-green-400 text-4xl md:text-5xl font-semibold mb-3 md:mb-4`}>03</div>
                        <h3 className="text-green-600 text-base md:text-lg font-semibold mb-3 md:mb-4">
                            Refer & Track Deals
                        </h3>
                        <ul className="space-y-2 text-gray-600 text-sm md:text-base leading-relaxed list-disc pl-5">
                            <li>
                                Create referrals for clients and send them to your connected
                                agents.
                            </li>
                            <li>Track all deals at a time.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;