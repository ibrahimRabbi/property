import React from 'react';

const page = () => {
    return (
        <div className='mt-12 md:mt-16 lg:mt-24 px-4 md:px-6 lg:px-4 min-h-screen'>
            <div className='text-center mb-8 md:mb-12 lg:mb-16'>
                <span className='text-sm md:text-base lg:text-lg'>Process Overview</span>
                <p className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#0EA800] font-semibold mt-2 md:mt-3 lg:mt-4'>
                    FREQUENTLY ASKED QUESTION
                </p>
            </div>

            <div className='space-y-6 md:space-y-8 lg:space-y-10 w-full sm:w-[95%] md:w-[85%] lg:w-[70%] mx-auto'>
                <div className="collapse collapse-plus bg-base-200 border border-base-300">
                    <input type="radio" name="my-accordion-3" defaultChecked />
                    <div className="collapse-title text-sm md:text-base font-semibold">
                        How do I create an account?
                    </div>
                    <div className="collapse-content text-xs md:text-sm">
                        Click the "Sign Up" button in the top right corner and follow the registration process.
                    </div>
                </div>
                
                <div className="collapse collapse-plus bg-base-200 border border-base-300">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title text-sm md:text-base font-semibold">
                        I forgot my password. What should I do?
                    </div>
                    <div className="collapse-content text-xs md:text-sm">
                        Click on "Forgot Password" on the login page and follow the instructions sent to your email.
                    </div>
                </div>
                
                <div className="collapse collapse-plus bg-base-200 border border-base-300">
                    <input type="radio" name="my-accordion-3" />
                    <div className="collapse-title text-sm md:text-base font-semibold">
                        How do I update my profile information?
                    </div>
                    <div className="collapse-content text-xs md:text-sm">
                        Go to "My Account" settings and select "Edit Profile" to make changes.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;