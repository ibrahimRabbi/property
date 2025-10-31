import React from 'react';
import styles from './_compo/banner.module.css'
import headline from '../../../../../public/headline.svg'
import Image from 'next/image';



const page = () => {
  return (
   <div className={`${styles.background} bg-white min-h-[70vh] sm:min-h-[80vh] md:min-h-[90vh] lg:min-h-screen bg-cover bg-center bg-no-repeat w-full mx-auto`}>
  <Image 
    width={780} 
    height={780} 
    alt='headline' 
    src={headline} 
    className='mx-auto  pt-52 md:pt-40 lg:pt-72  w-[600px] md:w-[550px] lg:w-[700px] lg:pl-16 px-4 sm:px-0' 
  />
</div>

  );
};

export default page;