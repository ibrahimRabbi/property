import React from 'react';
import styles from './_compo/banner.module.css'
import headline from '../../../../../public/headline.svg'
import Image from 'next/image';
import Link from 'next/link';



const page = () => {
  return (
   <div className={`${styles.background} bg-white min-h-[70vh] sm:min-h-[80vh] md:min-h-[95vh] lg:min-h-screen bg-cover bg-center bg-no-repeat w-full mx-auto`}>
  <Image 
    width={780} 
    height={780} 
    alt='headline' 
    src={headline} 
    className='mx-auto  pt-52 md:pt-40 lg:pt-64  w-[600px] md:w-[550px] lg:w-[700px] lg:pl-16 px-4 sm:px-0' 
  />

  <Link href='/dashboard'>
        <button className="bg-[#0EA800] text-white cursor-pointer text-base sm:text-lg md:text-xl lg:text-xl px-6 sm:px-8 md:px-10 py-2 rounded-full font-semibold mx-auto flex items-center gap-2 hover:bg-[#0c8f00] transition-colors shadow-lg hover:shadow-xl">
          <span>Guideline</span>
          <span className="text-lg sm:text-xl md:text-2xl">→</span>
        </button>
       </Link>
</div>

  );
};

export default page;