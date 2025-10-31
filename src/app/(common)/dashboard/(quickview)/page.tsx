"use client"
import React from 'react';
import StatusBar from '../_component/StatusBar';
import Image from 'next/image';
import qrCode from '../../../../../public/qr.svg'
import { MoveRight } from 'lucide-react';
import Link from 'next/link';
import ResponsiveRecordsTable from '../_component/TableCompo';
import { useGetAllReferenceQuery } from '@/redux/baseApi';
 


const page = () => {

  const {data:receivedReference} = useGetAllReferenceQuery({type:'received'});
  const {data:sentReference} = useGetAllReferenceQuery({type:'sent'});
 
//   console.log(sentReference,'receivedReference');   



    return (
        <div className='w-full mx-auto'>
            <div className='border-b-4 border-green-500 w-full flex items-center justify-between'>
                <p className='text-green-500 font-medium text-2xl'>Welcome Jhon Smith</p>
                <Image src={qrCode} alt='qr' />
            </div>
            <StatusBar />

            <div className='flex items-center justify-center mt-14'>
                <Link href='/dashboard/create-reference'> <button className='text-xl cursor-pointer px-14 py-3 text-white rounded-3xl bg-green-600 flex items-center gap-2 '>Send a New Reference <MoveRight /></button></Link>
            </div>
            <div className='space-y-10 mt-24 mb-14'>
                <div>
                    <p className='font-medium text-lg mb-2'>Recent Received Refers</p>
                
                    <ResponsiveRecordsTable data={receivedReference?.data} />
                </div>
                <div>
                    <p className='font-medium text-lg mb-2'>Recent Sent Refers</p>
                  
                    <ResponsiveRecordsTable data={sentReference?.data}/>
                </div>

            </div>
        </div>
    );
};

export default page;