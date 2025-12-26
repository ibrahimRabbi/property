import React, { useEffect, useState, useCallback } from 'react';
import { GoogleMap, LoadScript, Marker, useJsApiLoader, Autocomplete } from '@react-google-maps/api';

const containerStyle = {
    width: '100%',
    height: '400px',
};



function MapComponent({ address, setAddress, latLang }: { address: string; setAddress: any, latLang: { lat: number, lng: number } }) {

    const center = {
        lat: latLang?.lat || -37.8136,
        lng: latLang?.lng || 144.9631
    };
    // Load Google Maps API
    const { isLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        version: 'weekly',
        googleMapsApiKey: 'AIzaSyBaJYAi23RdaFYGZTlppT3_xK-WWw0Z8wM',
        libraries: ['places'],
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<google.maps.LatLngLiteral | null>(null);

    const onLoad = useCallback(function callback(map: google.maps.Map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map: google.maps.Map) {
        setMap(null);
    }, []);

    const onMapClick = useCallback((e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
            const lat = e.latLng.lat();
            const lng = e.latLng.lng();
            setSelectedLocation({ lat, lng });

            if (window.google) {
                const geocoder = new window.google.maps.Geocoder();
                geocoder.geocode({ location: { lat, lng } }, (results, status) => {
                    if (status === 'OK' && results && results[0]) {
                        setAddress(results[0].formatted_address);
                    } else {
                        setAddress('Address not found');
                    }
                });
            }
        }
    }, [setAddress]);

     useEffect(() => {
        setSelectedLocation({ lat: latLang.lat, lng: latLang.lng });
    }, [latLang])


    
    if (loadError) {
        return <div>Error loading map.</div>;
    }

    if (!isLoaded) {
        return <div>Loading...</div>;
    }

   

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={15}
            onLoad={onLoad}
            onUnmount={onUnmount}
            onClick={onMapClick}
        >
            {selectedLocation && <Marker position={selectedLocation} />}
        </GoogleMap>

    );
}

export default React.memo(MapComponent);
