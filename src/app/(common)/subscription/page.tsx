'use client'
import { useGetSubscriptionQuery } from '@/redux/baseApi';
import React from 'react';

const SubscriptionCard = () => {
    const {data} = useGetSubscriptionQuery({})
    console.log(data?.data)
  const plans = [
    {
      duration: '1 month',
      price: '$20',
      period: 'per month',
      features: [
        'Full access to all premium features',
        'Priority customer support',
        'No ads experience',
        'Cancel anytime'
      ]
    },
    {
      duration: '2 months',
      price: '$50',
      period: 'per 2 months',
      features: [
        'All Basic Plan features',
        'Advanced analytics',
        'Increased storage (50GB)',
        'Team collaboration tools'
      ]
    },
    {
      duration: '3 months',
      price: '$80',
      period: 'per 3 months',
      features: [
        'All Pro Plan features',
        'Unlimited storage',
        'Dedicated account manager',
        'Custom integrations',
        '24/7 phone support'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center pt-20 mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:text-4xl">
            Premium Subscription Plans
          </h1>
          <p className="text-gray-600 text-lg">
            Choose the plan that fits your needs
          </p>
        </div>

        {/* Cards Grid - Single column on mobile, 3 columns on desktop */}
        <div className="flex flex-col items-center space-y-6 md:grid md:grid-cols-3 md:gap-6 md:space-y-0 md:items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-md md:max-w-full flex flex-col"
            >
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Premium Plan</h3>
                  <p className="text-gray-500 mt-2">{plan.duration}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {plan.price}
                  </div>
                  <p className="text-gray-500">{plan.period}</p>
                  
                  {/* Savings */}
                  {index > 0 && (
                    <div className="mt-4">
                      <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                        Save ${index === 1 ? '10' : '20'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="mb-8 flex-grow">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg 
                          className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth="2" 
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <button
                  className="w-full py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                  Buy Now
                </button>

                {/* Footer */}
                <p className="text-center text-gray-500 text-sm mt-4">
                  No setup fees • Cancel anytime
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        {/* <div className="text-center mt-12 text-gray-600">
          <p>All plans include a 30-day money-back guarantee</p>
        </div> */}
      </div>
    </div>
  );
};

export default SubscriptionCard;