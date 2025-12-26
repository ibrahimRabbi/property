'use client';
import { useSearchParams } from 'next/navigation';
import BusinessDetailsForm from './_component/BusinessDetails';
import AgentetailsForm from './_component/AgentDetails';
import { useGetSingleReferenceQuery } from '@/redux/baseApi';


const page = () => {
  const queryParam = useSearchParams()
  const id = queryParam.get('id')
  const { data, isLoading, refetch } = useGetSingleReferenceQuery({ id })
  console.log('data from single reference',);
  const role = data?.data?.sender?.role


  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen text-base md:text-lg">Loading...</div>
  }

  return (
    <div>
      {
        role === 'business' ? <BusinessDetailsForm data={data} refetch={refetch} /> : <AgentetailsForm data={data} refetch={refetch} />
        // role2 === 'agent' ? <AgentetailsForm /> : <BusinessDetailsForm />
      }
    </div>
  );
};

export default page;