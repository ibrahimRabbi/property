import React from 'react';

const UpdateStatusBtn = ({ data, updateStatusHandler }: { data: any; updateStatusHandler: (status: string) => void }) => {
    return (
        <div>
             {
            data?.data?.status === 'confirmed' && data?.data?.type === 'received' && (
              <div className='w-full lg:w-auto flex justify-center lg:justify-start lg:pt-0'>
                <button onClick={() => updateStatusHandler('listed')} className='bg-blue-400 text-white px-6 sm:px-8 md:px-10 py-2 sm:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-blue-500 transition-colors active:scale-95 shadow-md'>
                  Listed
                </button>
              </div>
            )
          }
          {
            data?.data?.status === 'listed' && data?.data?.type === 'received' && (
              <div className='w-full lg:w-auto flex justify-center lg:justify-start lg:pt-0'>
                <button onClick={() => updateStatusHandler('sold')} className='bg-blue-400 text-white px-6 sm:px-8 md:px-10 py-2 sm:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-blue-500 transition-colors active:scale-95 shadow-md'>
                  Sold
                </button>
              </div>
            )
          }
          {
            data?.data?.status === 'sold' && data?.data?.type === 'received' && (
              <div className='w-full lg:w-auto flex justify-center lg:justify-start lg:pt-0'>
                <button onClick={() => updateStatusHandler('settled')} className='bg-blue-400 text-white px-6 sm:px-8 md:px-10 py-2 sm:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-blue-500 transition-colors active:scale-95 shadow-md'>
                  Settled
                </button>
              </div>
            )
          }
          {
            data?.data?.status === 'settled' && data?.data?.type === 'received' && (
              <div className='w-full lg:w-auto flex justify-center lg:justify-start lg:pt-0'>
                <button onClick={() => updateStatusHandler('paid')} className='bg-blue-400 text-white px-6 sm:px-8 md:px-10 py-2 sm:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-blue-500 transition-colors active:scale-95 shadow-md'>
                  paid
                </button>
              </div>
            )
          }
        </div>
    );
};

export default UpdateStatusBtn;