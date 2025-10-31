'use client'
import React, { useState } from 'react';
import StatusBar from '../../_component/StatusBar';
import Image from 'next/image';
import qrCode from '../../../../../../public/qr.svg'

export default function PropertyDetailsForm() {
    const [signature, setSignature] = useState('');

    const details = [
        { label: "Owner's Name", value: "Ryan Charmer" },
        { label: "Phone", value: "4444555666" },
        { label: "Email", value: "alex@gmail.com" },
        { label: "Contact Through", value: "Mail" },
        { label: "Property Address", value: "20 Darling Rd" },
        { label: "Share Commission", value: "50%" },
        { label: "Commission", value: "3%" }
    ];

    return (
        <div className="mb-10">

            <div className='border-b-4 border-green-500 w-full flex items-center justify-between'>
                <p className='text-[#0EA800] font-medium text-2xl'>View Details</p>
                <Image src={qrCode} alt='qr' />
            </div>

            <StatusBar />

            <div className="space-y-3 mt-14">
                {details.map((detail, index) => (
                    <div key={index} className="flex text-sm">
                        <div className="text-gray-700 min-w-[140px]">
                            {detail.label}
                        </div>
                        <div className="text-gray-900">
                            : {detail.value}
                        </div>
                    </div>
                ))}

                {/* Document Row */}
                <div className="flex text-sm items-center">
                    <div className="text-gray-700 min-w-[140px]">
                        Document
                    </div>
                    <div>
                        : <button className="bg-green-500 text-white text-xs px-3 py-1.5 rounded ml-1 hover:bg-green-600">
                            View Document
                        </button>
                    </div>
                </div>

                {/* Est. Property Value */}
                <div className="flex text-sm">
                    <div className="text-gray-700 min-w-[140px]">
                        Est. Property Value
                    </div>
                    <div className="text-gray-900">
                        : 456$
                    </div>
                </div>

                {/* Create Signature */}
                <div className="flex text-sm items-start pt-2">
                    <div className="text-gray-700 min-w-[140px]">
                        Create Signature
                    </div>
                    <div className="flex-1">
                        <div className="text-gray-900">:</div>
                        <div className="ml-3">
                            <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M10 35 Q 15 25, 20 30 T 35 28 Q 40 25, 45 32 M 50 20 Q 55 15, 60 25 T 70 22 M 75 28 L 80 35 M 85 20 L 85 35 Q 88 38, 92 35 M 95 22 Q 100 18, 105 25 T 110 23"
                                    stroke="#374151"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                    style={{ filter: 'url(#rough)' }}
                                />
                                <defs>
                                    <filter id="rough">
                                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" result="noise" />
                                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.5" />
                                    </filter>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}