'use client';
import { useResendOtpMutation, useVerifyEmailMutation } from '@/redux/baseApi';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState, useRef, ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';
import toast from 'react-hot-toast';

export default function OTPVerification() {
    const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
    const inputRefs: React.RefObject<HTMLInputElement | null>[] = [
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null)
    ];
    const router = useRouter();
    const [verifyEmail] = useVerifyEmailMutation();
    const [resendOtp] = useResendOtpMutation(); 
    const queryParams = useSearchParams()  
    const path = queryParams.get('path')  || '/';
    
    

    const handleChange = (index: number, value: string): void => {
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newOtp: string[] = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (value && index < 5) {
                inputRefs[index + 1].current?.focus();
            }
        }
    };

    const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs[index - 1].current?.focus();
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>): void => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text/plain').trim();
        const pastedDigits = pastedData.replace(/\D/g, '').slice(0, 6);

        if (pastedDigits.length > 0) {
            const newOtp: string[] = [...otp];
            for (let i = 0; i < pastedDigits.length && i < 6; i++) {
                newOtp[i] = pastedDigits[i];
            }
            setOtp(newOtp);

            const lastIndex = Math.min(pastedDigits.length, 5);
            inputRefs[lastIndex].current?.focus();
        }
    };

    const handleVerify = async () => {
        try {
            const verified = await verifyEmail({otp:otp.join('')}).unwrap()
           
            if (verified?.code === 200) {
                toast.success(verified?.message)
                if(path === '/auth/forget-password'){
                    router.push('/auth/sign-in')
                }else{
                    router.push('/auth/sign-in?redirect=/details')
                }
            }
        } catch (err: any) {
            toast.error(err?.data?.message || 'something went wrong')
        }
    };


    const resendHandler = async () => {
 
        try {
            const verified = await resendOtp({}).unwrap()
            console.log(verified);
            if (verified?.code === 200) {
                toast.success(verified?.message)
            }
        } catch (err: any) {
            toast.error(err?.data?.message || 'something went wrong')
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-lg p-10 w-full max-w-lg border-2 border-green-300">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-green-500 mb-2">Verify Number</h1>
                    <p className="text-green-400 text-sm">
                        Please enter the otp we have sent you in your email.
                    </p>
                </div>

                <div className="flex justify-center gap-3 mb-8">
                    {otp.map((digit: string, index: number) => (
                        <input
                            key={index}
                            ref={inputRefs[index]}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(index, e.target.value)}
                            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(index, e)}
                            onPaste={handlePaste}
                            className="w-16 h-16 text-center text-2xl font-semibold text-gray-700 border-2 border-gray-300 rounded-2xl focus:outline-none focus:border-green-400 transition-colors"
                        />
                    ))}
                </div>

                <div className="flex justify-between items-center mb-8 text-sm">
                    <span className="text-gray-600">Didn't receive code?</span>
                    <button onClick={resendHandler} className="text-green-400 cursor-pointer hover:text-green-500 font-medium">
                        Resend
                    </button>
                </div>

                <button
                    onClick={handleVerify}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-2xl transition-colors text-lg"
                >
                    Verify Number
                </button>
            </div>
        </div>
    );
}