'use client'
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Autocomplete } from '@react-google-maps/api';


type AddressField = string;



const AddressCompo = ({ address, setAddress }: { address: string, setAddress: any }) => {

    const [country, setCountry] = useState<AddressField>("Australia");
    const [state, setState] = useState<AddressField>("");
    const [city, setCity] = useState<AddressField>("");
    const [streetNo, setStreetNo] = useState<AddressField>("");
    const [postCode, setpostCode] = useState<AddressField>("");
    const [unit, setUnit] = useState<AddressField>("");
    const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);



    const handleAddressChange = (field: string, value: string) => {

        const updatedAddress = {
            country,
            state,
            city,
            streetNo,
            postCode,
            unit,
            [field]: value,
        };


        switch (field) {
            case "state":
                setState(value);
                break;
            case "city":
                setCity(value);
                break;
            case "streetNo":
                setStreetNo(value);
                break;
            case "postCode":
                setpostCode(value);
                break;
            case "unit":
                setUnit(value);
                break;
        }


        const fullAddress = [
            updatedAddress.unit,
            updatedAddress.streetNo,
            updatedAddress.city,
            updatedAddress.state,
            updatedAddress.postCode,
            updatedAddress.country
        ]
            .filter(Boolean)
            .join(", ");

        setAddress(fullAddress);

    };




    const handlePlaceChanged = () => {
        if (!autocompleteRef.current) return;

        const place = autocompleteRef.current.getPlace();
        const formattedAddress = place.formatted_address || streetNo;

        setStreetNo(formattedAddress);
    };




    return (
        <div className="gap-2 sm:gap-4 mt-10 space-y-5">
            <div className="grid grid-cols-2 gap-5 mt-3">

                {/* street address */}
                <div className="flex-1 w-full">
                    <label className="block text-xs font-medium mb-1">Street Address</label>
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
                            onChange={(e) => handleAddressChange("streetNo", e.target.value)}
                            placeholder="type street..."
                            required
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
                        />
                    </Autocomplete>




                </div>

                {/* city */}
                <div className="flex-1 w-full">
                    <label className="block text-xs font-medium mb-1">City / suburban</label>
                    <input

                        value={city}
                        onChange={(e) => handleAddressChange("city", e.target.value)}
                        placeholder="type city...."
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
                    />

                </div>

                {/* state */}
                <div className="flex-1 w-full">
                    <label className="block text-xs font-medium mb-1">State</label>
                    <input

                        value={state}
                        onChange={(e) => handleAddressChange("state", e.target.value)}
                        placeholder="type state name"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
                    />

                </div>

                {/* post code */}
                <div className="flex-1 w-full">
                    <label className="block text-xs font-medium mb-1">post Code</label>
                    <input

                        value={postCode}
                        onChange={(e) => handleAddressChange("postCode", e.target.value)}
                        placeholder="type post code...."
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
                    />

                </div>


            </div>
        </div>
    );
};

export default AddressCompo;