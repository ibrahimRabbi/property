import Image from 'next/image';
import React from 'react';
import line from '../../../../../public/line.svg'
import Link from 'next/link';
import getMyProfile from '@/lib/getMyProfile';

const page = async () => {
  const user = await getMyProfile()
   
  return (
    <section className="bg-[#F0FFED] py-12 sm:py-16 md:py-20 lg:py-24 flex flex-col items-center justify-center text-center relative overflow-hidden px-4 md:px-6">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0EA800] leading-tight sm:leading-snug">Your Global Real Estate Network <br className="hidden sm:block" /> Starts Here
      </h2>

      {/* Subtext */}
      <p className="text-gray-600 mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg md:text-xl lg:text-xl max-w-3xl mx-auto leading-relaxed">
        Join thousands of agents worldwide. Build trust, share clients, and <br className="hidden sm:block" /> grow your business.
      </p>

      {/* Center Button with lines */}
      <div className="flex items-end justify-between w-full relative mt-8 sm:mt-10 md:mt-12 lg:mt-0">
        {/* Left Line */}
        <Image 
          className='hidden lg:block w-[280px] xl:w-[350px] 2xl:w-auto' 
          alt='line left' 
          src={line} 
        />
        
        {/* Button */}
       {
        user?.data ? <Link href='/dashboard'>
        <button className="bg-[#0EA800] text-white cursor-pointer text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 rounded-full font-semibold mx-auto flex items-center gap-2 hover:bg-[#0c8f00] transition-colors shadow-lg hover:shadow-xl">
          <span>Go To Dashboard</span>
          <span className="text-lg sm:text-xl md:text-2xl">→</span>
        </button>
       </Link> : <Link href='/auth/sign-up'>
        <button className="bg-[#0EA800] text-white cursor-pointer text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 rounded-full font-semibold mx-auto flex items-center gap-2 hover:bg-[#0c8f00] transition-colors shadow-lg hover:shadow-xl">
          <span>Join Now It's Free</span>
          <span className="text-lg sm:text-xl md:text-2xl">→</span>
        </button>
       </Link>
       }
        
        {/* Right Line */}
        <Image 
          className='rotate-y-180 hidden lg:block w-[280px] xl:w-[350px] 2xl:w-auto' 
          alt='line right' 
          src={line} 
        />
      </div>
    </section>
  );
};

export default page;