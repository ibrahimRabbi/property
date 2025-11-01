'use client'
import React, { useState } from 'react';
import StatusBar from '../../_component/StatusBar';
import Image from 'next/image';
import qrCode from '../../../../../../public/qr.svg'
import { Upload } from 'lucide-react';
import { useParams, useSearchParams } from 'next/navigation';
import { useGetSingleReferenceQuery, useReciverAcceptReferMutation, useSenderSignetureMutation, useUpdateStatusMutation, useUploadImageMutation } from '@/redux/baseApi';
import toast from 'react-hot-toast';
import { set, useForm } from 'react-hook-form';
import DocumentModal from './_component/DocumentModal';
import ProgressStepBar from '@/components/ProgressStepBar';


interface FormData {
  commissionShareRate: string;
  commissionRate: string;
  propertyValue: string;
  receiverSignature: string;
}



export default function PropertyDetailsForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ mode: 'onSubmit' });

  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [senderSigneture, setSenderSigneture] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
    
  const queryParam = useSearchParams()
  const daynamicSegment = useParams()
  const id = queryParam.get('id')
  const fileData = new FormData();


  const { data, isLoading, refetch } = useGetSingleReferenceQuery({ id })
  const [addData] = useReciverAcceptReferMutation()
  const [uploadImage] = useUploadImageMutation();
  const [addSenderSigneture] = useSenderSignetureMutation();
  const [updateStatus] = useUpdateStatusMutation();

  console.log('data', data);
 

  // type: "received"
  // status: "created"
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      setProfilePicture(file);
      setFileError('');
    }
  };

  const onSubmit = async (data: FormData) => {

    if (!profilePicture) {
      setFileError('Document is required');
      toast.error('Please fix all validation errors before submitting');
      return;
    }

    let imageUrl = '';
    try {
      if (profilePicture) {
        fileData.append('file', profilePicture);
        const uploading = await uploadImage(fileData).unwrap()
        imageUrl = uploading?.data?.url
      }

      const dataBody = {
        documents: imageUrl || '',
        ...data
      };


      const added = await addData({ id, data: dataBody }).unwrap();
      console.log('added', added);
      if (added?.code === 200) {
        toast.success(added?.message);
        //router.push('/');
      }
    } catch (error: any) {
      console.log('error', error);
      toast.error(error?.data?.message || 'Something went wrong, please try again later.');
    }
  };

  const signatureHandler = async () => {
    try {
      const adding = await addSenderSigneture({ id, data: { senderSignature: senderSigneture } }).unwrap();
      if (adding?.code === 200) {
        toast.success(adding?.message);
        refetch()
      }
    } catch (error) {
      toast.error('Something went wrong, please try again later.');
    }
  }

   const updateStatusHandler = async () => {
    try {
      const adding = await updateStatus({ id, data: { status: 'listed' } }).unwrap();
      if (adding?.code === 200) {
        toast.success(adding?.message);
        refetch()
      }
    } catch (error) {
      toast.error('Something went wrong, please try again later.');
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen text-base md:text-lg">Loading...</div>
  }

  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <div className='border-b-2 sm:border-b-4 border-green-500 w-full flex items-end justify-between gap-2 sm:gap-3 pb-2 sm:pb-3 px-4 sm:px-6 lg:px-8'>
        <p className='text-[#0EA800] font-medium text-lg sm:text-xl md:text-2xl'>All Reference</p>
        <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
          <Image src={qrCode} alt='qr' className="w-full h-full object-contain" />
        </div>
      </div>
     <ProgressStepBar/>
      <div className="my-6 sm:my-8 md:my-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 w-full lg:flex-1">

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
                Address
              </div>
              <div className="text-gray-900 break-words sm:ml-2">
                <span className="hidden sm:inline">: </span>{data?.data?.address}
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
                      Share Commission
                    </div>
                    <div className="text-gray-900 break-words sm:ml-2">
                      <span className="hidden sm:inline">: </span>{data?.data?.commissionShareRate} %
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                      Commission
                    </div>
                    <div className="text-gray-900 break-words sm:ml-2">
                      <span className="hidden sm:inline">: </span>{data?.data?.commissionRate} %
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                      Document
                    </div>
                    <div className="text-gray-900 break-words sm:ml-2">
                      <span className="hidden sm:inline">: </span>
                      <button onClick={()=>setIsModalOpen(true)} className='bg-[#83CD20] rounded-sm px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-white cursor-pointer hover:bg-[#73bd10] transition-colors active:scale-95'>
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
                      <span className="hidden sm:inline">: </span>{data?.data?.receiverSignature}
                    </div>
                  </div>
                  {
                  data?.data?.senderSignature ?  <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                     owner Signature
                    </div>
                    <div className="text-gray-900 break-words sm:ml-2">
                      <span className="hidden sm:inline">: </span>{data?.data?.senderSignature}
                    </div>
                  </div> : ''
                  }
                </div>
              ) : ''
            }


{/* signeture filed */}
            {
              data?.data?.status === 'accepted' && data?.data?.type === 'sent' && (
                <div>
                  <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Owner Signature
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-start gap-2">
                        <span className="hidden sm:inline pt-2">:</span>
                        <textarea
                          onChange={(e) => setSenderSigneture(e.target.value)}
                          className={`w-full border-gray-300 bg-gray-50 hover:border-green-200 focus:border-green-200 h-24 sm:h-28 md:h-32 border rounded px-3 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 'focus:ring-blue-500'} focus:border-transparent resize-none`}
                          placeholder="Enter your signature" />
                      </div>
                    </div>
                  </div>


                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 justify-center pb-6">
                    <button
                      type="button"
                      className="bg-red-600 text-white px-8 sm:px-10 md:px-12 py-2 sm:py-2.5 md:py-3 rounded text-xs sm:text-sm md:text-xs font-medium hover:bg-red-700 transition-colors w-full sm:w-auto active:scale-95"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={signatureHandler}
                      className="bg-blue-600 text-white px-10 sm:px-12 md:px-14 py-2 sm:py-2.5 md:py-3 rounded text-xs sm:text-sm md:text-xs font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto active:scale-95"
                    >
                      Send
                    </button>
                  </div>
                </div>

              )
            }


{/* //input fileds for reciver */}
            {
              data?.data?.status === 'created' && data?.data?.type === 'received' && (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5 md:space-y-6 pt-4 lg:w-[70%]">
                  {/* Share Commission Input */}
                  <div className="flex flex-col sm:flex-row sm:items-start text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Share Commission
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline">:</span>
                        <input
                          type="text"
                          {...register('commissionShareRate', {
                            required: 'Share commission is required',
                            validate: {
                              isNumber: (value) => !isNaN(parseFloat(value)) || 'Share commission must be a valid number',
                              inRange: (value) => {
                                const num = parseFloat(value);
                                return (num >= 0 && num <= 50) || 'Share commission must be between 0-50%';
                              }
                            }
                          })}
                          placeholder="0-50%"
                          className={`border ${errors.commissionShareRate ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 text-xs sm:text-sm md:text-base w-full focus:outline-none focus:ring-2 ${errors.commissionShareRate ? 'focus:ring-red-500' : 'focus:ring-blue-500'} focus:border-transparent`}
                        />
                      </div>
                      {errors.commissionShareRate && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{errors.commissionShareRate.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Commission Input */}
                  <div className="flex flex-col sm:flex-row sm:items-start text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Commission
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline">:</span>
                        <input
                          type="text"
                          {...register('commissionRate', {
                            required: 'Commission is required',
                            validate: {
                              isNumber: (value) => !isNaN(parseFloat(value)) || 'Commission must be a valid number',
                              inRange: (value) => {
                                const num = parseFloat(value);
                                return (num >= 1 && num <= 3) || 'Commission must be between 1-3%';
                              }
                            }
                          })}
                          placeholder="1-3%"
                          className={`border ${errors.commissionRate ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 text-xs sm:text-sm md:text-base w-full focus:outline-none focus:ring-2 ${errors.commissionRate ? 'focus:ring-red-500' : 'focus:ring-blue-500'} focus:border-transparent`}
                        />
                      </div>
                      {errors.commissionRate && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{errors.commissionRate.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Document Upload */}
                  <div className="flex flex-col sm:flex-row sm:items-start text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Document
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline">:</span>
                        <div className={`relative border ${fileError ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 w-full hover:border-gray-400 transition-colors`}>
                          <input
                            type="file"
                            onChange={handleImageUpload}
                            className="absolute cursor-pointer opacity-0 w-full h-full top-0 left-0"
                          />
                          <div className="flex items-center justify-between pointer-events-none">
                            <span className="text-gray-500 text-xs sm:text-sm truncate pr-2">
                              {profilePicture ? profilePicture.name : 'Choose file'}
                            </span>
                            <Upload className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                      {fileError && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{fileError}</p>
                      )}
                    </div>
                  </div>

                  {/* Property Value Input */}
                  <div className="flex flex-col sm:flex-row sm:items-start text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Property Value
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline">:</span>
                        <input
                          type="text"
                          {...register('propertyValue', {
                            required: 'Property value is required',
                            validate: {
                              isNumber: (value) => !isNaN(parseFloat(value)) || 'Property value must be a valid number',
                              isPositive: (value) => parseFloat(value) > 0 || 'Property value must be greater than 0'
                            }
                          })}
                          placeholder="Enter property value"
                          className={`border ${errors.propertyValue ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 text-xs sm:text-sm md:text-base w-full focus:outline-none focus:ring-2 ${errors.propertyValue ? 'focus:ring-red-500' : 'focus:ring-blue-500'} focus:border-transparent`}
                        />
                      </div>
                      {errors.propertyValue && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{errors.propertyValue.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Signature Section */}
                  <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Create Signature
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-start gap-2">
                        <span className="hidden sm:inline pt-2">:</span>
                        <textarea
                          {...register('receiverSignature', {
                            required: 'Signature is required',
                            minLength: {
                              value: 3,
                              message: 'Signature must be at least 3 characters'
                            }
                          })}
                          className={`w-full h-24 sm:h-28 md:h-32 border ${errors.receiverSignature ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 ${errors.receiverSignature ? 'focus:ring-red-500' : 'focus:ring-blue-500'} focus:border-transparent resize-none`}
                          placeholder="Enter your signature"
                        />
                      </div>
                      {errors.receiverSignature && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{errors.receiverSignature.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 justify-center pb-6">
                    <button
                      type="button"
                      className="bg-red-600 text-white px-8 sm:px-10 md:px-12 py-2 sm:py-2.5 md:py-3 rounded text-xs sm:text-sm md:text-xs font-medium hover:bg-red-700 transition-colors w-full sm:w-auto active:scale-95"
                    >
                      Decline
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-10 sm:px-12 md:px-14 py-2 sm:py-2.5 md:py-3 rounded text-xs sm:text-sm md:text-xs font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto active:scale-95"
                    >
                      Send
                    </button>
                  </div>
                </form>
              )
            }

          </div>

          {/* Listed Button - interface for reciver Side Element */}
          {
            data?.data?.status === 'confirmed' && data?.data?.type === 'received' && (
              <div className='w-full lg:w-auto flex justify-center lg:justify-start lg:pt-0'>
                <button onClick={updateStatusHandler} className='bg-blue-400 text-white px-6 sm:px-8 md:px-10 py-2 sm:py-2.5 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-blue-500 transition-colors active:scale-95 shadow-md'>
                  Listed
                </button>
              </div>
            )
          }
        </div>
      </div>
      <DocumentModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} data={data}/>
    </div>
  );
}