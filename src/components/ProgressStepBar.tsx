import React, { useState } from 'react';

const ProgressStepBar = ({data}:{data:any}) => {
 

  const [currentStatus, setCurrentStatus] = useState(data?.status);
  
 
  const steps = [
    { id: 'created', label: 'New Leads', value: '$947' },
    { id: 'accepted', label: 'Accepted', value: '$647' },
    { id: 'listed', label: 'Listed', value: '$847' },
    { id: 'sold', label: 'Sold', value: '$907' },
    { id: 'settled', label: 'Settled', value: '$687' },
    { id: 'paid', label: 'Paid', value: '$857' }
  ];
  
  // Current step er index ber kora
  const currentStepIndex = steps.findIndex(step => step.id === currentStatus);
  
  // Check kora je kon step active hobe
  const isStepActive = (index:number) => {
    return index <= currentStepIndex;
  };
  
  return (
    <div className="w-full p-4 md:p-8">
      {/* Desktop View - Horizontal */}
      <div className="hidden md:block">
        <div className="relative flex items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="flex-1 relative flex flex-col items-center">
              {/* Step Circle */}
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white font-semibold transition-all duration-300 relative z-10 ${
                isStepActive(index) 
                  ? ' bg-purple-600' 
                  : 'bg-gray-400'
              }`}>
                <div className="text-center">
                  <div className="text-xs">{step.label}</div>
                  <div className="text-xs font-bold">{step.value}</div>
                </div>
              </div>
              
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="absolute top-8 left-1/2 w-full h-1 -z-0">
                  <div className={`h-full transition-all duration-300 ${
                    isStepActive(index + 1) 
                      ? 'bg-purple-600' 
                      : 'bg-gray-400'
                  }`} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View - Vertical */}
      <div className="md:hidden">
        <div className="relative flex flex-col">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex items-center mb-6 last:mb-0">
              {/* Step Circle */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-semibold transition-all duration-300 relative z-10 flex-shrink-0 ${
                isStepActive(index) 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                  : 'bg-gray-400'
              }`}>
                <div className="text-center">
                  <div className="text-xs">{step.label.split(' ')[0]}</div>
                  <div className="text-xs font-bold">{step.value}</div>
                </div>
              </div>
              
              {/* Step Label - Mobile e pashe dekhabe */}
              <div className="ml-4">
                <div className={`font-semibold ${
                  isStepActive(index) ? 'text-purple-600' : 'text-gray-500'
                }`}>
                  {step.label}
                </div>
                <div className="text-sm text-gray-600">{step.value}</div>
              </div>
              
              {/* Vertical Connecting Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-7 top-14 w-0.5 h-6 -z-0">
                  <div className={`h-full transition-all duration-300 ${
                    isStepActive(index + 1) 
                      ? 'bg-gradient-to-b from-purple-500 to-pink-500' 
                      : 'bg-gray-400'
                  }`} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
     
    </div>
  );
};

export default ProgressStepBar;