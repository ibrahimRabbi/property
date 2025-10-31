import React, { ReactNode } from 'react';



const layout = ({children,banner, joinNow, wave,choose, success,question, contact}:{children:ReactNode,banner:ReactNode, joinNow:ReactNode, wave:ReactNode,choose:ReactNode,success:ReactNode,question:ReactNode,contact:ReactNode}) => {


    return (
        <div >
            {children}
            {banner}
            {joinNow}
            {wave}
            {choose}
            {success}
            {question}
            {contact}
        </div>
    );
};

export default layout;