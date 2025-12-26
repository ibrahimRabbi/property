'use client';

import { useCompletedProfileMutation, useUploadImageMutation } from '@/redux/baseApi';
import { Camera } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import toast from 'react-hot-toast';

type FormData = {
    companyName: string;
    address: string;
    phone: string;
    licenseNo: string;
    code?: string;
};

export default function BusinessCompo() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [profileUrl, setProfileUrl] = useState('');
    const [selectedClass, setSelectedClass] = useState('selectOne');
    const [uploadImage] = useUploadImageMutation();
    const [compeletedProfile] = useCompletedProfileMutation();
    const router = useRouter();
    const formData = new FormData();

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files ? event.target.files[0] : null;
        if (file) {
            setProfilePicture(file);
        }
    };

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        let imageUrl = '';
        try {
            if (profilePicture) {
                formData.append('file', profilePicture);
                const uploading = await uploadImage(formData).unwrap()
                imageUrl = uploading?.data?.url
            }

            const dataBody = {
                profileImage: imageUrl || '',
                ...data
            };

            const compeleting = await compeletedProfile(dataBody).unwrap()
            if (compeleting?.code === 200) {
                toast.success(compeleting?.message);
                router.push('/');
            }
        } catch (error: any) {
            console.log('error', error);
            toast.error(error?.data?.message || 'Something went wrong, please try again later.');
        }

    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6 sm:p-8 md:p-10 lg:p-12">
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-8 sm:p-10 lg:p-12 border-2 border-green-500">
                {/* Header */}
                <div className="text-center mb-6 sm:mb-7 md:mb-8">
                    <h1 className="text-3xl font-semibold text-green-600 mb-2 sm:mb-3">
                        Complete Your Profile
                    </h1>
                    <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">
                        Tell us more about yourself so we can personalize your experience. Your profile helps agents across the globe trust and connect with you.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
                    {/* Profile Picture */}
                    <div className="text-center">
                        <div className="flex flex-col items-center">
                            <label htmlFor="profilePicture" className="w-28 h-28 mx-auto bg-gray-500 rounded-full flex justify-center items-center cursor-pointer">
                                {profilePicture ? (
                                    <img src={URL.createObjectURL(profilePicture)} alt="Profile" className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <div>
                                        <Camera className='size-8 text-white' />
                                    </div>
                                )}
                            </label>
                            <label className='mt-4 cursor-pointer' htmlFor="profilePicture">Add Your Profile Picture</label>

                        </div>
                        <input
                            type="file"
                            id="profilePicture"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                    </div>



                    {/* Business name */}
                    <div>
                        <label htmlFor="serviceAreas" className="block text-gray-800 font-medium mb-2 text-sm sm:text-base">Business Name</label>
                        <input
                            type="text"
                            id="serviceAreas"
                            placeholder="enter your business name"
                            {...register('companyName', { required: 'Service areas are required' })}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 text-sm sm:text-base"
                        />
                        {errors.companyName && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.companyName.message}</p>}
                    </div>






                    {/* License Number */}
                    <div>
                        <label htmlFor="licenseNumber" className="block text-gray-800 font-medium mb-2 text-sm sm:text-base">Address</label>
                        <input
                            type="text"
                            id="licenseNumber"
                            placeholder="enter your license number"
                            {...register('address', { required: 'address is required' })}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 text-sm sm:text-base"
                        />
                        {errors.address && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.address.message}</p>}
                    </div>



                    {/* Contact Number */}
                    <div>
                        <label htmlFor="contactNumber" className="block text-gray-800 font-medium mb-2 text-sm sm:text-base">Contact Number</label>
                        <input
                            type="text"
                            id="contactNumber"
                            placeholder="enter contact number"
                            {...register('phone', { required: 'Contact number is required' })}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 text-sm sm:text-base"
                        />
                        {errors.phone && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.phone.message}</p>}
                    </div>

                    {/* ABN Number */}
                    <div>
                        <label htmlFor="abnNumber" className="block text-gray-800 font-medium mb-2 text-sm sm:text-base">ABN Number</label>
                        <input
                            type="text"
                            id="abnNumber"
                            placeholder="enter ABN number"
                            {...register('licenseNo', { required: 'abn number is required' })}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 text-sm sm:text-base"
                        />
                        {errors.licenseNo && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.licenseNo.message}</p>}
                    </div>

                    {/* Referral Code */}
                    <div>
                        <label htmlFor="referralCode" className="block text-gray-800 font-medium mb-2 text-sm sm:text-base">Referral Code (Optional)</label>
                        <input
                            type="text"
                            id="referralCode"
                            placeholder="enter a referral code"
                            {...register('code')}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 text-sm sm:text-base"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 cursor-pointer text-white font-semibold py-3 sm:py-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                    > Complete
                    </button>
                </form>
            </div>
        </div>
    );
}
