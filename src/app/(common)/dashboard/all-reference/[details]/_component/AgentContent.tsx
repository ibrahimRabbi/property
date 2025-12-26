import React, { useEffect, useState } from 'react';

const AgentContent = ({ data, setIsModalOpen }: { data: any, setIsModalOpen: any }) => {

    const [comission, setComission] = useState(0);
    const [shearComission, setShearComission] = useState(0);




    useEffect(() => {
        const commissionRate = data?.data?.propertyValue * data?.data?.commissionRate / 100
        const commissionShareRate = data?.data?.type === 'sent' ? 100 - data?.data?.commissionShareRate : data?.data?.commissionShareRate
        setComission(commissionRate)
        setShearComission(commissionShareRate)
    }, [data])



    return (
        <div className="space-y-4 sm:space-y-5 md:space-y-6 w-full lg:flex-1">
            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0 lg:w-[80%]">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                    Address
                </div>
                <div className="text-gray-900 break-words sm:ml-2 font-semibold text-lg">
                    <span className="hidden sm:inline">: </span>{data?.data?.address}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                    Owner's Name
                </div>
                <div className="text-gray-900 break-words sm:ml-2">
                    <span className="hidden sm:inline">: </span>{data?.data?.ownerName}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                    Phone
                </div>
                <div className="text-gray-900 break-words sm:ml-2">
                    <span className="hidden sm:inline">: </span>{data?.data?.ownerPhone}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                    Email
                </div>
                <div className="text-gray-900 break-words sm:ml-2">
                    <span className="hidden sm:inline">: </span>{data?.data?.ownerEmail}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                    Contact Through
                </div>
                <div className="text-gray-900 break-words sm:ml-2">
                    <span className="hidden sm:inline">: </span>{data?.data?.howToContact}
                </div>
            </div>
            {/* more details after give input */}
            {
                data?.data?.status !== 'created' ? (
                    <div className="space-y-4 sm:space-y-5 md:space-y-6 pt-4">
                        <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                            <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                {data?.data?.type === 'sent' ? 'Shear Commission' : 'Recive Commission'}

                            </div>
                            <div className="text-gray-900 break-words sm:ml-2">
                                <span className="hidden sm:inline">: </span>{(comission * shearComission) / 100}$
                                <span className='text-gray-500'> ({shearComission}%)</span>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                            <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                Commission
                            </div>
                            <div className="text-gray-900 break-words sm:ml-2">
                                <span className="hidden sm:inline">: </span>{comission}$ <span className='text-gray-500'>({data?.data?.commissionRate}%)</span>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                            <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                Document
                            </div>
                            <div className="text-gray-900 break-words sm:ml-2">
                                <span className="hidden sm:inline">: </span>
                                <button onClick={() => setIsModalOpen(true)} className='bg-[#83CD20] rounded-sm px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-white cursor-pointer hover:bg-[#73bd10] transition-colors active:scale-95'>
                                    View Document
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                            <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                Est. Property Value
                            </div>
                            <div className="text-gray-900 break-words sm:ml-2">
                                <span className="hidden sm:inline">: </span>{data?.data?.propertyValue} $
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                            <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                Reciver Signature
                            </div>
                            <div className="text-gray-900 break-words sm:ml-2">
                                <div className="flex items-start gap-2">
                                    <span className="hidden sm:inline">: </span>
                                    <img width={250} src={data?.data?.receiverSignature} alt="" />
                                </div>
                            </div>
                        </div>
                        {
                            data?.data?.senderSignature ? <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                                    owner Signature
                                </div>
                                <div className="text-gray-900 break-words sm:ml-2">
                                    <div className="flex items-start gap-2">
                                        <span className="hidden sm:inline">: </span>
                                        <img width={250} src={data?.data?.senderSignature} alt="" />
                                    </div>
                                </div>
                            </div> : ''
                        }
                    </div>
                ) : ''
            }
        </div>
    );
};

export default AgentContent;