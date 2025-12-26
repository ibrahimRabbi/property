import getMyProfile from '@/lib/getMyProfile';
import React from 'react';
import BusinessProfileEditForm from './_compo/BusinessProfile';
import AgentProfileEditForm from './_compo/AgentProfile';

const page = async () => {

  const myprofile = await getMyProfile()
  
  return (
    <div>
      {
        myprofile?.data?.role === 'business' ? <BusinessProfileEditForm /> : <AgentProfileEditForm />
      }
    </div>
  );
};

export default page;