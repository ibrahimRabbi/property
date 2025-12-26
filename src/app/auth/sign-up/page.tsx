'use client';
import { useSignupMutation } from '@/redux/baseApi';
import { setCookie } from 'cookies-next/client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useForm, SubmitHandler, FieldValues } from 'react-hook-form';
import toast from 'react-hot-toast';

// Define the types for the form data
type FormData = {
  firstName?: string;
  lastName?: string;
  name : string;
  email: string;
  password: string;
  confirmPassword: string;
  terms?: boolean;
};

export default function SignUpForm() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();
  const query = useSearchParams()
  const role = query.get('role') || 'agent'
  const [signup]  = useSignupMutation()

 
   
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
       
      const finalData = {
        name : `${data?.firstName} ${data?.lastName}`,
        email : data?.email,
        password : data?.password,
        confirmPassword : data?.confirmPassword,
        role:role
      }
      
      const created = await signup(finalData).unwrap()
 
      if (created?.code === 201) {
        toast.success(created?.message)
        setCookie('token', created?.data?.verificationToken, { maxAge: 60 * 60 * 24 * 1 });
        router.push('/auth/verify-otp')
      }
     
    } catch (err: any) {
      toast.error(err?.data?.message || 'something went wrong')
    }
  };


  return (
   <Suspense fallback={<div>Loading...</div>}>
     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="w-full max-w-[95%] sm:max-w-[85%] md:max-w-xl lg:max-w-2xl bg-white rounded-xl sm:rounded-2xl shadow-lg border-2 border-green-400 p-6 sm:p-8 md:p-10 lg:p-12">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-7 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-2 sm:mb-3 px-2">
            Create Your Account
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed px-2">
            Start your journey with the Global Agent Referral Network. Sign up in just a few
            <br className="hidden sm:block" />
            {' '}seconds and unlock access to a worldwide community of agents.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-gray-800 font-medium mb-1.5 sm:mb-2 text-sm sm:text-base">
             First Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your Frist name"
              {...register('firstName', {
                required: 'First Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' }
              })}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
            />
            {errors.firstName && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label htmlFor="name" className="block text-gray-800 font-medium mb-1.5 sm:mb-2 text-sm sm:text-base">
             Last Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your Last name"
              {...register('lastName', {
                required: 'Last Name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' }
              })}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
            />
            {errors.lastName && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.lastName.message}</p>}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-gray-800 font-medium mb-1.5 sm:mb-2 text-sm sm:text-base">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
            />
            {errors.email && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-gray-800 font-medium mb-1.5 sm:mb-2 text-sm sm:text-base">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Create a new password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' }
                })}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 p-1"
              >
                {showPassword ? (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password Field */}
          <div>
            <label htmlFor="confirmPassword" className="block text-gray-800 font-medium mb-1.5 sm:mb-2 text-sm sm:text-base">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                placeholder="Re-enter password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: value =>
                    value === watch('password') || 'Passwords do not match'
                })}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-700 placeholder:text-gray-400 text-sm sm:text-base"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 p-1"
              >
                {showConfirmPassword ? (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-2 sm:gap-3 py-1 sm:py-2">
            <input
              type="checkbox"
              id="terms"
              {...register('terms', { required: 'You must agree to the terms' })}
              className="mt-0.5 sm:mt-1 w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 flex-shrink-0"
            />
            <label htmlFor="terms" className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              I have read & agreed to Peared{' '}
              <Link href="#" className="text-green-500 hover:text-green-600 underline">
                Terms of Use
              </Link>{' '}
              and{' '}
              <a href="#" className="text-green-500 hover:text-green-600 underline">
                Privacy Policy
              </a>
            </label>
            {errors.terms && <p className="text-red-500 text-xs sm:text-sm -mt-2">{errors.terms.message}</p>}
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full cursor-pointer bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-2.5 sm:py-3 md:py-3.5 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg text-sm sm:text-base"
          >
            Sign Up
          </button>
        </form>

        {/* Sign In Link */}
        <p className="text-center mt-4 sm:mt-5 md:mt-6 text-gray-600 text-xs sm:text-sm md:text-base">
          Already have an account?{' '}
          <Link href="#" className="text-green-500 hover:text-green-600 font-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
   </Suspense>
  );
}
