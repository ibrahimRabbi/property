import React from 'react';
import AgentCompo from './_compo/AgentCompo';
import BusinessCompo from './_compo/BusinesssCompo';
import getMyProfile from '@/lib/getMyProfile';

const page = async () => {

    const myprofile = await  getMyProfile()
 
    return (
        <div>
             {
                myprofile.data?.role === 'business' ? <BusinessCompo/> : <AgentCompo/>
             }
        </div>
    );
};

export default page;