
import React, { Suspense } from "react";
import SelectUserClient from "./SelectUserClient";

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SelectUserClient />
    </Suspense>
  );
};

export default Page;

