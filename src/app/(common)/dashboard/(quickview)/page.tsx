"use client"
import React from 'react';
import StatusBar from '../_component/StatusBar';
import Image from 'next/image';

import { MoveRight, QrCode, ScanLine } from 'lucide-react';
import Link from 'next/link';
import ResponsiveRecordsTable from '../_component/TableCompo';
import { useGetAllReferenceQuery, useGetMyProfileQuery } from '@/redux/baseApi';
import ScannerHeader from '../_component/ScannerHeader';



const page = () => {

    const { data: receivedReference } = useGetAllReferenceQuery({ type: 'received' });
    const { data: sentReference } = useGetAllReferenceQuery({ type: 'sent' });
    const { data: myProfile } = useGetMyProfileQuery({})



    return (
        <div className='w-full mx-auto'>
            <ScannerHeader title={`Welcome ${myProfile?.data?.name || ''}`} />
            <StatusBar />

            <div className='flex items-center justify-center mt-14'>
                <Link href='/dashboard/create-reference'>
                    <button className='text-xl cursor-pointer px-14 py-3 text-white rounded-3xl bg-green-600 flex items-center gap-2 '>
                        Send a New Lead
                        <MoveRight />
                    </button>
                </Link>
            </div>
            <div className='space-y-10 mt-24 mb-14'>
                <div>
                    <p className='font-medium text-lg mb-2'>Recent Received Refers</p>
                    <ResponsiveRecordsTable data={receivedReference?.data} />
                </div>
                <div>
                    <p className='font-medium text-lg mb-2'>Recent Sent Refers</p>
                    <ResponsiveRecordsTable data={sentReference?.data} />
                </div>
            </div>
        </div>
    );
};

export default page;