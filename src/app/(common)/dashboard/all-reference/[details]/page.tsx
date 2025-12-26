'use client';
import { useSearchParams } from 'next/navigation';
import BusinessDetailsForm from './_component/BusinessDetails';
import AgentetailsForm from './_component/AgentDetails';


const page = () => {
  const queryParam = useSearchParams()
  const id = queryParam.get('id')
  const role = 'business'
  const role2 = 'agent'
 

  return (
    <div>
      {
        role === 'business' ? <BusinessDetailsForm /> : <AgentetailsForm />
        // role2 === 'agent' ? <AgentetailsForm /> : <BusinessDetailsForm />
      }
    </div>
  );
};

export default page;