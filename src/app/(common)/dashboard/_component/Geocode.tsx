import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Autocomplete } from '@react-google-maps/api';
import Script from 'next/script';

const TestC = () => {
  const [streetNo, setStreetNo] = useState("");
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  
  const handlePlaceChanged = () => {
    if (!autocompleteRef.current) return;

    const place = autocompleteRef.current.getPlace();
    const formattedAddress = place.formatted_address || streetNo;

    setStreetNo(formattedAddress);
  };

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.onload = () => {
        if (window.google) {
          setIsLoaded(true);
        }
      };
    }
  }, []);

//   AIzaSyBaJYAi23RdaFYGZTlppT3_xK-WWw0Z8wM
  return (
    <div className="grid grid-cols-2 gap-5 mt-3">
      <Script
        strategy="afterInteractive"
        src={`https://maps.googleapis.com/maps/api/js?key=AIzaSyC0vcu3MtubW_o4PSOSNHez-UVM5A4yEnE&libraries=places`}
        onLoad={() => setIsLoaded(true)}
      />

      {/* street address */}
      <div className="flex-1 w-full">
        <label className="block text-xs font-medium mb-1">Street Address</label>
        {isLoaded ? (
          <Autocomplete
            onLoad={(autocomplete) => {
              autocompleteRef.current = autocomplete;
            }}
            onPlaceChanged={handlePlaceChanged}
            options={{
              types: ["geocode", "establishment"],
              fields: ["address_components", "formatted_address", "geometry", "name"],
            }}>
            <input
              value={streetNo}
              onChange={(e) => setStreetNo(e.target.value)}
              placeholder="type street..."
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
            />
          </Autocomplete>
        ) : (
          <p>Loading Google Maps...</p>
        )}
      </div>
    </div>
  );
};

export default TestC;
