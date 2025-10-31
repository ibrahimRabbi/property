import React from 'react';
import choose from '../../../../../public/choose.svg'
import Image from 'next/image';

export default function WorldwideConnections() {
    return (
        <div className="mt-12 md:mt-14 lg:mt-16 px-4 md:px-6 lg:px-4">
            <div className='text-center mb-8 md:mb-12 lg:mb-16'>
                <span className='text-base md:text-lg'>Process Overview</span>
                <p className='text-3xl md:text-4xl lg:text-5xl text-[#0EA800] font-semibold mt-2 md:mt-3 lg:mt-4'>Why Choose this?</p>
            </div>


            <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-36 max-w-7xl mx-auto">

                <div className="flex gap-4 md:gap-6 w-full lg:w-auto">
                    {/* Vertical Line */}
                    <div className="w-0.5 bg-gray-300 flex-shrink-0"></div>

                    {/* Content */}
                    <div className="space-y-6 md:space-y-8 flex-1">
                        <h1 className="text-2xl md:text-3xl font-semibold text-green-600 flex items-start">
                            <span className="text-green-500 mr-2 md:mr-3 text-2xl md:text-3xl">◆</span>
                            Worldwide Connections
                        </h1>

                        <div className="space-y-4 md:space-y-6">
                            {/* Secure System */}
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className="text-gray-700 text-base md:text-lg">Secure System</span>
                            </div>

                            {/* Stronger Partnerships */}
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className="text-gray-700 text-base md:text-lg">Stronger Partnerships</span>
                            </div>

                            {/* Easy to Use */}
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className="text-gray-700 text-base md:text-lg">Easy to Use</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4 md:space-y-6 text-center lg:text-left w-full lg:w-auto flex flex-col items-center lg:items-start">
                    <Image 
                        alt='choose' 
                        src={choose} 
                        className='w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] h-auto'
                    />
                    <p className="text-gray-800 text-base md:text-lg max-w-[320px] md:max-w-none">
                        Grow your business beyond borders.
                    </p>
                </div>
            </div>
        </div>
    );
}