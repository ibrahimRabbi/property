import React, { useState, useRef, useCallback } from 'react';
import { GoogleMap, LoadScript, Autocomplete } from '@react-google-maps/api';

const libraries = ['places'];

const AddressComponent = () => {
  const [address, setAddress] = useState('');
  const [coordinates, setCoordinates] = useState(null);
  const autocompleteRef = useRef(null);

  // Handle when the user selects an address from the autocomplete suggestions
  const onPlaceChanged = useCallback(() => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.formatted_address) {
        setAddress(place.formatted_address);
        
        // Extract coordinates if available
        if (place.geometry && place.geometry.location) {
          setCoordinates({
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          });
        }
      }
    }
  }, []);

  // Handle manual address input changes
  const handleInputChange = (event) => {
    setAddress(event.target.value);
  };

  return (
    <div className="address-component">
      <h3>Enter Your Address</h3>
      
      {/* Load the Google Maps script with Places library */}
      <LoadScript
        googleMapsApiKey="AIzaSyBaJYAi23RdaFYGZTlppT3_xK-WWw0Z8wM"
        libraries={libraries}
      >
        <Autocomplete
          onLoad={(autoC) => (autocompleteRef.current = autoC)}
          onPlaceChanged={onPlaceChanged}
        >
          <input
            type="text"
            placeholder="Enter your address..."
            value={address}
            onChange={handleInputChange}
            className="address-input"
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
        </Autocomplete>
      </LoadScript>

      {address && (
        <div className="address-info">
          <p><strong>Selected Address:</strong> {address}</p>
          {coordinates && (
            <p><strong>Coordinates:</strong> Lat {coordinates.lat.toFixed(6)}, Lng {coordinates.lng.toFixed(6)}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AddressComponent;