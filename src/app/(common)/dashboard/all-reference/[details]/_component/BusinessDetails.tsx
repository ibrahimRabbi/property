'use client'
import React, { useRef, useState } from 'react';
import {  useSearchParams } from 'next/navigation';
import { useGetSingleReferenceQuery, useReciverAcceptReferMutation, useSenderSignetureMutation, useUpdateStatusMutation, useUploadImageMutation } from '@/redux/baseApi';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import DocumentModal from './DocumentModal';
import ProgressStepBar from '@/components/ProgressStepBar';
import ScannerHeader from '../../../_component/ScannerHeader';
import CountdownTimer from './CountTimer';
import SignatureCanvas from 'react-signature-canvas';
import UpdateStatusBtn from './UpdateStatusBtn';
import BusinessContent from './BusinessContent';


interface FormData {
  referralFee?: string;
  receiverSignature?: string;
}



export default function BusinessDetailsForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ mode: 'onSubmit' });

  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  // const [senderSigneture, setSenderSigneture] = useState<string>('');
  const [receiverSignature, setReceiverSignature] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sigCanvas = useRef<SignatureCanvas | null>(null);


  const queryParam = useSearchParams()
  // const daynamicSegment = useParams()
  const id = queryParam.get('id')
  const fileData = new FormData();


  const { data, isLoading, refetch } = useGetSingleReferenceQuery({ id })
  const [addData] = useReciverAcceptReferMutation()
  const [uploadImage] = useUploadImageMutation();
  const [addSenderSigneture] = useSenderSignetureMutation();
  const [updateStatus] = useUpdateStatusMutation();



  const getSignature = () => {
    if (sigCanvas.current) {
      const signatureDataUrl = sigCanvas.current.toDataURL();
      setReceiverSignature(signatureDataUrl);
      return signatureDataUrl;
    }
    return '';
  };

  const onSubmit = async (data: FormData) => {
    const signatureDataUrl = getSignature();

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
        ...data,
        receiverSignature: signatureDataUrl
      };

      const added = await addData({ id, data: dataBody }).unwrap();

      if (added?.code === 200) {
        toast.success(added?.message);
        refetch()
      }
    } catch (error: any) {
      console.log('error', error);
      toast.error(error?.data?.message || 'Something went wrong, please try again later.');
    }
  };

  const signatureHandler = async () => {
    try {

      const signatureDataUrl = getSignature();


      const adding = await addSenderSigneture({ id, data: { senderSignature: signatureDataUrl } }).unwrap();
      if (adding?.code === 200) {
        toast.success(adding?.message);
        refetch()
      }
    } catch (error) {
      toast.error('Something went wrong, please try again later.');
    }
  }

  const updateStatusHandler = async (status: string) => {
    try {
      const adding = await updateStatus({ id, data: { status: status } }).unwrap();
      if (adding?.code === 200) {
        toast.success(adding?.message);
        refetch(); // Refetch data to update the progress bar immediately
      }
    } catch (error) {
      toast.error('Something went wrong, please try again later.');
    }
  }

  const clearSignature = () => {
    sigCanvas.current?.clear();
    setReceiverSignature('');
  };


  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen text-base md:text-lg">Loading...</div>
  }


  return (
    <div className="min-h-screen w-full">
      {/* Header */}
      <ScannerHeader title='Refer Details' />
      {
        data?.data?.status === 'created' ? <div className='flex items-center justify-end'> <div className='flex items-center gap-2 mt-1 mb-2'>
          <p>Expire Will : </p>
          <CountdownTimer createdAt={data?.data?.createdAt} />
        </div>
        </div> : ''
      }
      <ProgressStepBar refatch={refetch} data={data?.data} />


      <div className="my-6 sm:my-8 md:my-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:gap-8">
          {/* Main Content */}
           <BusinessContent data={data} />
           
            {/* owner signature filed */}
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
                        <div>
                          <SignatureCanvas
                            ref={sigCanvas}
                            backgroundColor="#faf9f7"
                            penColor="black"
                            canvasProps={{ width: 570, className: 'sigCanvas border border-gray-300 rounded' }}
                            onEnd={() => {
                              const signatureDataUrl = sigCanvas.current?.toDataURL();
                              setReceiverSignature(signatureDataUrl || '');
                            }}
                          />
                          <div className="flex justify-between mt-2">
                            <button
                              type="button"
                              onClick={clearSignature}
                              className="bg-green-500 text-white px-4 py-1.5 rounded text-xs hover:bg-green-600 transition-colors"
                            >
                              Clear
                            </button>
                          </div>
                        </div>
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

                  {/* Referral Fee */}
                  <div className="flex flex-col sm:flex-row sm:items-start text-xs sm:text-sm md:text-base gap-2 sm:gap-0">
                    <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium sm:pt-2">
                      Referral Fee
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline">:</span>
                        <input
                          type="text"
                          {...register('referralFee', {
                            required: 'Referral fee is required',
                            validate: {
                              isNumber: (value) => (typeof value === 'string' && !isNaN(parseFloat(value))) || 'Referral fee must be a valid number',
                              isPositive: (value) => (typeof value === 'string' && parseFloat(value) > 0) || 'Referral fee must be greater than 0'
                            }
                          })}
                          placeholder="Enter referral fee"
                          className={`border ${errors.referralFee ? 'border-red-500' : 'border-gray-300'} rounded px-3 py-2 text-xs sm:text-sm md:text-base w-full focus:outline-none focus:ring-2 ${errors.referralFee ? 'focus:ring-red-500' : 'focus:ring-blue-500'} focus:border-transparent`}
                        />
                      </div>
                      {errors.referralFee && (
                        <p className="text-red-500 text-xs mt-1 sm:ml-4">{errors.referralFee.message}</p>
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
                        <span className="hidden sm:inline mt-2">: </span>
                        <div>
                          <SignatureCanvas
                            ref={sigCanvas}
                            backgroundColor="#faf9f7"
                            penColor="black"
                            canvasProps={{ width: 570, className: 'sigCanvas border border-gray-300 rounded' }}
                            onEnd={() => {
                              const signatureDataUrl = sigCanvas.current?.toDataURL();
                              setReceiverSignature(signatureDataUrl || '');
                            }}
                          />
                          <div className="flex justify-between mt-2">
                            <button
                              type="button"
                              onClick={clearSignature}
                              className="bg-red-500 text-white px-4 py-1.5 rounded text-xs hover:bg-red-600 transition-colors"
                            >
                              Clear
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-24 sm:pt-6 justify-center pb-6">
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

          <UpdateStatusBtn data={data} updateStatusHandler={updateStatusHandler} />
        </div>
      </div>
      <DocumentModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} data={data} />
    </div>
  );
}