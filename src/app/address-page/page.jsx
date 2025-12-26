import React from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';

// Dynamically import the AddressComponent to prevent SSR issues with Google Maps
const AddressComponent = dynamic(() => import('../components/AddressComponent'), {
  ssr: false
});

export default function AddressPage() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Head>
        <title>Address Input with Google Maps Autocomplete</title>
        <meta name="description" content="Example of Google Maps autocomplete for address input" />
      </Head>
      
      <h1>Google Maps Address Autocomplete Example</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <AddressComponent />
      </div>
      
      <div>
        <h2>How it works:</h2>
        <ul>
          <li>Start typing an address in the input field</li>
          <li>Google Maps will suggest addresses based on your input</li>
          <li>Select an address from the suggestions</li>
          <li>The selected address will be displayed below the input field</li>
        </ul>
      </div>
    </div>
  );
}