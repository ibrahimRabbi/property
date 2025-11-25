import { cookies } from "next/headers";
 

const getMyProfile = async () => {
const token = (await cookies()).get('token')?.value;
    
    const  fethcing = await fetch('https://agent-mamun.sarv.live/api/v1//user/me',{
        method : 'GET',
        headers : {
            'authorization' : `Bearer ${token}`,
        }

    })
    const convertToJson = await fethcing.json();
    
    return convertToJson;
    
};

export default getMyProfile;