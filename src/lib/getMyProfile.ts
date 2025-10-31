import { cookies } from "next/headers";
 

const getMyProfile = async () => {
const token = (await cookies()).get('token')?.value;
    
    const  fethcing = await fetch('https://api.carim.com.au/api/v1//user/me',{
        method : 'GET',
        headers : {
            'authorization' : `Bearer ${token}`,
        }

    })
    const convertToJson = await fethcing.json();
    
    return convertToJson;
    
};

export default getMyProfile;