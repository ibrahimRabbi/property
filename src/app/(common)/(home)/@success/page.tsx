import Image from 'next/image';
import React from 'react';
import shade from '../../../../../public/successStory/backShade.svg'
import successImage from '../../../../../public/successStory/success.svg'

const page = () => {
    return (
        <div className='mt-16 md:mt-20 lg:mt-28 px-4 md:px-6 lg:px-4'>
            {/* Header */}
            <div className='text-center mb-8 md:mb-12 lg:mb-16'>
                <span className='text-base md:text-lg'>Process Overview</span>
                <p className='text-3xl md:text-4xl lg:text-5xl text-[#0EA800] font-semibold mt-2 md:mt-3 lg:mt-4'>Success Story</p>
            </div>

            <div className='flex lg:flex-row flex-col items-end justify-center gap-6 md:gap-8 lg:gap-10 mx-auto w-full md:w-[90%] lg:w-[70%]'>

                {/* Image Container - Centered with larger sizes */}
                <div className='relative w-full sm:w-[85%] md:w-[50%] lg:w-[45%] h-[320px] sm:h-[380px] md:h-[420px] lg:h-[480px] flex items-center justify-center'>
                    <Image 
                        className='absolute left-1/2 -translate-x-1/2 top-0 w-[280px] sm:w-[340px] md:w-[380px] lg:w-[440px]' 
                        alt='shade' 
                        src={shade} 
                    />
                    <Image 
                        className='absolute z-10 left-1/2 -translate-x-1/2 top-6 sm:top-8 md:top-10 lg:top-12 w-[300px] sm:w-[360px] md:w-[400px] lg:w-[460px]' 
                        alt='success' 
                        src={successImage} 
                    />
                </div>

                {/* Testimonial Card */}
                <div className="bg-gradient-to-br from-[#83CD20] to-[#92df2d] rounded-2xl md:rounded-3xl p-6 md:p-7 lg:p-8 shadow-lg w-full md:w-[60%] lg:w-[50%] lg:mt-0 mt-12">

                    <div className="text-white text-4xl md:text-5xl font-bold leading-none mb-3 md:mb-4">"</div>

                    <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-6 md:mb-7 lg:mb-8">
                        Through the Global Agent Referral Network, I closed a deal with an agent in another country within 2 months. It's the easiest way to expand your business internationally!
                    </p>

                    <div className="flex justify-end mb-4 md:mb-5 lg:mb-6">
                        <span className="text-white text-4xl md:text-5xl font-bold leading-none">"</span>
                    </div>

                    <div className="pt-3 md:pt-4">
                        <p className="text-white font-semibold text-base md:text-lg">
                            Sarah M., Real Estate Agent
                        </p>
                        <p className="text-white/90 text-xs md:text-sm mt-1">
                            Australia
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;