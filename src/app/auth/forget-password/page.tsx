'use client';
import { useForgetPasswordMutation } from '@/redux/baseApi';
import { setCookie } from 'cookies-next/client';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [forgetPassword] = useForgetPasswordMutation()
    const router = useRouter()
    const currentpath = usePathname()
    console.log(currentpath);

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleSubmit = async () => {
        try {
            setError('');
            setSuccess(false);

            if (!email) {
                setError('Email is required');
                return;
            }

            if (!validateEmail(email)) {
                setError('Please enter a valid email address');
                return;
            }
            const forgetting = await forgetPassword({ email }).unwrap();
            
            if (forgetting?.code === 200) {
                setSuccess(true);
                setSuccess(false);
                setCookie('token',forgetting?.data?.resetPasswordToken)
                setEmail('');
                router.push(`/auth/verify-otp?path=${currentpath}`);
                
            }


        } catch (err: any) {
            toast.error(err?.data?.message || 'Something went wrong');
        }

    };

    const handleKeyPress = (e: any) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
            <div className="w-full max-w-[90%] sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl bg-white rounded-xl sm:rounded-2xl border-2 border-green-400 p-6 sm:p-8 md:p-10 shadow-sm">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-green-600 text-center mb-2">
                    Forgot Password
                </h1>
                <p className="text-green-400 text-center text-xs sm:text-sm md:text-base mb-6 sm:mb-8 px-2">
                    Please enter your email to reset your password.
                </p>

                <div className="space-y-4 sm:space-y-6">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-gray-800 text-xs sm:text-sm md:text-base font-medium mb-2"
                        >
                            Email
                        </label>
                        <input
                            type="text"
                            id="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError('');
                            }}
                            onKeyPress={handleKeyPress}
                            placeholder="enter your email"
                            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 md:py-3.5 border ${error ? 'border-red-500' : 'border-gray-300'
                                } rounded-md sm:rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-xs sm:text-sm md:text-base`}
                        />
                        {error && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5 sm:mt-2">{error}</p>
                        )}
                        {success && (
                            <p className="text-green-600 text-xs sm:text-sm mt-1.5 sm:mt-2">OTP sent successfully!</p>
                        )}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-medium py-2 sm:py-3 md:py-2 rounded-md sm:rounded-lg transition-colors duration-200 text-sm sm:text-base md:text-base touch-manipulation"
                    >
                        Send OTP
                    </button>
                </div>
            </div>
        </div>
    );
}