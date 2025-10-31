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
                    <div key={index} className="flex text-sm items-start">
                        <div className="text-gray-700 min-w-[140px] py-1">
                            {detail.label}
                        </div>
                        <div className="text-gray-900 flex-1 py-1">
                            : {detail.value}
                        </div>
                    </div>
                ))}

                {/* Document Row */}
                <div className="flex text-sm items-start">
                    <div className="text-gray-700 min-w-[140px] py-1">
                        Document
                    </div>
                    <div className="flex-1 py-1">
                        : <button className="bg-green-500 text-white text-xs px-3 py-1 rounded ml-1 hover:bg-green-600">
                            View Document
                        </button>
                    </div>
                </div>

                {/* Est. Property Value */}
                <div className="flex text-sm items-start">
                    <div className="text-gray-700 min-w-[140px] py-1">
                        Est. Property Value
                    </div>
                    <div className="text-gray-900 flex-1 py-1">
                        : 456$
                    </div>
                </div>

                {/* Create Signature */}
                <div className="flex text-sm items-start">
                    <div className="text-gray-700 min-w-[140px] py-1">
                        Create Signature
                    </div>
                    <div className="flex-1">
                        :
                    </div>
                </div>

                {/* Signature Box */}
                <div className="mt-2">
                    <textarea
                        value={signature}
                        onChange={(e) => setSignature(e.target.value)}
                        className="lg:w-[50%] w-[90%] h-36 border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        placeholder=""
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 justify-center">
                    <button className="bg-red-600 text-white px-8 py-2 rounded text-sm font-medium hover:bg-red-700 transition-colors">
                        Decline
                    </button>
                    <button className="bg-blue-600 text-white px-8 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}