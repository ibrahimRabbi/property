import { cookies } from "next/headers";
 

const getMyProfile = async () => {
const token = (await cookies()).get('token')?.value;
    
    const fethcing = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/user/me`,{
        method : 'GET',
        headers : {
            'authorization' : `Bearer ${token}`,
        }

    })
    const convertToJson = await fethcing.json();
    
    return convertToJson;
    
};

export default getMyProfile;