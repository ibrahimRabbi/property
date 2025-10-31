'use client'
import React, { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function JoinAs() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const router = useRouter();

  

  const handleSelect = (role: string) => {
    setSelectedRole(role);
    
  };

  const handleNext = () => {
    if (selectedRole) {
      router.push(`/auth/sign-up?role=${selectedRole}`);
    }
  };

  return (
    <div className="flex items-center justify-center h-[90vh] bg-white px-4">
      <div className="border border-green-400 rounded-2xl p-6 sm:p-10 w-full max-w-2xl shadow-sm">
        {/* Title */}
        <h2 className="text-center text-2xl sm:text-3xl font-semibold text-gray-800 mb-8">
          Join As
        </h2>

        {/* Options */}
        <div className="space-y-4 mb-6">
          {/* Business Referrer */}
          <button
            onClick={() => handleSelect('business')}
            className={`w-full cursor-pointer flex items-center justify-center gap-2 py-3 rounded-lg border transition-all duration-200 ${
              selectedRole === 'business'
                ? 'bg-green-100 border-green-500'
                : 'bg-gradient-to-r from-gray-50 to-green-50 border-green-200 hover:border-green-400'
            }`}
          >
            <span className="text-2xl">👨‍💼</span>
            <span className="text-gray-800 font-medium text-base sm:text-lg">
              Business Referrer
            </span>
          </button>

          {/* Licensed Agent */}
          <button
            onClick={() => handleSelect('agent')}
            className={`w-full flex items-center cursor-pointer justify-center gap-2 py-3 rounded-lg border transition-all duration-200 ${
              selectedRole === 'agent'
                ? 'bg-green-100 border-green-500'
                : 'bg-gradient-to-r from-gray-50 to-green-50 border-green-200 hover:border-green-400'
            }`}
          >
            <span className="text-2xl">🏠</span>
            <span className="text-gray-800 font-medium text-base sm:text-lg">
              Licensed Agent
            </span>
          </button>
        </div>

        {/* Sign Up Button */}
        <button
          onClick={handleNext}
          className={`w-full text-white font-semibold cursor-pointer text-base sm:text-lg py-3 rounded-md transition-colors ${
            selectedRole ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
          }`}
          disabled={!selectedRole}>
          Next
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{' '}
          <Link href='/auth/sign-in' className="text-green-600 font-medium hover:underline cursor-pointer">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
