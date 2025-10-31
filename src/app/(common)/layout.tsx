import Footer from '@/components/Footer';
import Navber from '@/components/Navber';
import RNavber from '@/components/responsive/RNavber';
import React, { ReactNode } from 'react';

const layout = ({children}:{children:ReactNode}) => {
    return (
        <div>
            <Navber/>
            <RNavber/>
            {children}
            <Footer/>
        </div>
    );
};

export default layout;