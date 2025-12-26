import React, { useState, useRef, useCallback } from 'react';
import { LoadScript, Autocomplete } from '@react-google-maps/api';

// Simplified version of the address component without map display
const SimpleAddressInput = ({ onAddressSelect, placeholder = "Enter your address..." }) => {
  const [address, setAddress] = useState('');
  const autocompleteRef = useRef(null);

  const onPlaceChanged = useCallback(() => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.formatted_address) {
        const selectedAddress = place.formatted_address;
        setAddress(selectedAddress);
        
        // Call the parent callback if provided
        if (onAddressSelect && typeof onAddressSelect === 'function') {
          // Extract coordinates if available
          const coordinates = place.geometry && place.geometry.location ? {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          } : null;
          
          onAddressSelect(selectedAddress, coordinates);
        }
      }
    }
  }, [onAddressSelect]);

  const handleInputChange = (event) => {
    setAddress(event.target.value);
    
    // If parent provided an onChange handler for raw input changes
    if (onAddressSelect && typeof onAddressSelect === 'function') {
      onAddressSelect(event.target.value, null); // Pass null for coordinates on raw input
    }
  };

  return (
    <LoadScript
      googleMapsApiKey="AIzaSyBaJYAi23RdaFYGZTlppT3_xK-WWw0Z8wM"
      libraries={['places']}
    >
      <Autocomplete
        onLoad={(autoC) => (autocompleteRef.current = autoC)}
        onPlaceChanged={onPlaceChanged}
      >
        <input
          type="text"
          placeholder={placeholder}
          value={address}
          onChange={handleInputChange}
          className="address-input"
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            boxSizing: 'border-box'
          }}
        />
      </Autocomplete>
    </LoadScript>
  );
};

export default SimpleAddressInput;