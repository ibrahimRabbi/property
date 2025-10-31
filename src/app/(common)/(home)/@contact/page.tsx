import React from 'react';

const page = () => {
    return (
        <div className='bg-[#83CD20] flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20 w-[95%] md:w-[85%] lg:w-[70%] mx-auto my-12 md:my-16 lg:my-24 py-8 md:py-10 px-6 md:px-8 rounded-2xl md:rounded-3xl'>
           <div className='w-full lg:w-[60%] text-center lg:text-left'>
             <h1 className='text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight md:leading-relaxed'>
                We're Here to Help You, Anytime.
             </h1>
            <p className='mt-6 md:mt-8 lg:mt-10 text-white text-sm md:text-base'>
                Have questions, feedback, or need support? Our team is available 24/7 to assist you.
            </p>
           </div>

           <div className='flex flex-col sm:flex-row w-full lg:w-[40%] gap-4 sm:gap-0'>
            <div className='bg-[#0EA800] text-white rounded-2xl md:rounded-3xl text-xs md:text-sm p-4 md:p-5 w-full sm:w-auto sm:flex-1'>
                <p className='font-medium mb-1'>Call For a Quote:</p>
                <p className='font-semibold text-sm md:text-base'>+92 1234 866 731</p>
            </div>
            <div className='bg-white rounded-2xl md:rounded-3xl p-4 md:p-5 w-full sm:w-auto sm:flex-1 sm:-ml-8 md:-ml-10 lg:-ml-14 sm:z-10'>
                <p className='text-black font-medium mb-1 text-xs md:text-sm'>Email Address:</p>
                <p className='text-[#0EA800] font-semibold text-sm md:text-base'>username@domain.com</p>
            </div>
           </div>
        </div>
    );
};

export default page;