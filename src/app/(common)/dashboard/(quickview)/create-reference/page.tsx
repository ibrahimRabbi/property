"use client";
import { useCreateReferanceMutation, useGetAllReferenceQuery } from "@/redux/baseApi";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import ScannerHeader from "../../_component/ScannerHeader";
import { Suspense, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Autocomplete } from "@react-google-maps/api";


type AddressField = string;

interface CreateReferencePayload {
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  howToContact: string;
  address: string;
  postalCode: string
}

function parseGooglePlaceResult(place: google.maps.places.PlaceResult) {


  let city = '';
  let state = '';
  let country = '';
  let postalCode = '';

  place.address_components?.forEach(component => {
    const types = component.types;


    if (types.includes('locality')) {
      city = component.long_name;
    }


    if (types.includes('administrative_area_level_1')) {
      state = component.long_name;

    }

    if (types.includes('postal_code')) {
      postalCode = component.long_name;
    }

    if (types.includes('country')) {
      country = component.long_name;
    }

  });


  return {
    city,
    state,
    country,
    postalCode,
    fullAddress: place.formatted_address as string
  };
}






export default function PropertyOwnerForm() {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const [create] = useCreateReferanceMutation();
  const router = useRouter();
  const { refetch } = useGetAllReferenceQuery({});
  // Function to convert address to lat/lng
  // const geocodeAddress = (address: string) => {
  //   if (window.google) {
  //     const geocoder = new window.google.maps.Geocoder();


  //     geocoder.geocode({ address }, (results, status) => {
  //       if (status === 'OK' && results[0]) {
  //         const location = results[0].geometry.location;
  //         setLatLng({
  //           lat: location.lat(),
  //           lng: location.lng(),
  //         });
  //       } else {
  //         console.error('Geocode was not successful for the following reason: ' + status);
  //       }
  //     });
  //   }
  // };


  const [street, setStreet] = useState("");
  const [state, setState] = useState<AddressField>("");
  const [city, setCity] = useState<AddressField>("");
  const [postCode, setpostCode] = useState<AddressField>("");
  const [house, setHouse] = useState<AddressField>("");
  const [isLoaded, setIsLoaded] = useState(false);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);


  const [fullAddress, setfullAddress] = useState('')


  const handlePlaceChanged = () => {
    if (!autocompleteRef.current) return;

    const place = autocompleteRef.current.getPlace();
    const formattedAddress = place.formatted_address || fullAddress;
    setfullAddress(formattedAddress);
    setStreet(formattedAddress)
    const result = parseGooglePlaceResult(place as {});
    setStreet(place.name as string)
    setCity(result.city)
    setState(result.state)
    setpostCode(result.postalCode)
  };



  // const handleAddressChange = (field: string, value: string) => {

  //   switch (field) {
  //     case "fullAddress":
  //       setfullAddress(value)
  //       break;
  //     case "city":
  //       setCity(value);
  //       break;
  //     case "state":
  //       setState(value);
  //       break;
  //     case "postCode":
  //       setpostCode(value);
  //       break;

  //   }

  //   const updatedAddress = {
  //     fullAddress,
  //     state,
  //     city,
  //     postCode,
  //     [field]: value,
  //   };

  //   const fullAddressString = [
  //     updatedAddress.fullAddress,
  //     updatedAddress.city,
  //     updatedAddress.state,
  //     updatedAddress.postCode,
  //   ]
  //     .filter(Boolean)
  //     .join(", ");

  //   setAdd(fullAddressString);

  // };



  const onSubmit = async (data: Partial<CreateReferencePayload>) => {
    const payload = {
      ...data,
      postalCode: postCode,
      address: `${house === '' ? '' : house} ${street}, ${city} ${state} ${postCode}, Australia`
    };

    try {
      const created = await create(payload).unwrap();
      if (created?.code === 201) {
        toast.success(created?.message);
        router.push(`/dashboard/select-user?referId=${created?.data?._id}`);
        refetch();
      }
    } catch (err: any) {
      toast.error(err?.data?.message || 'Something went wrong');
    }
  };



  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.onload = () => {
        if (window.google) {
          setIsLoaded(true);
        }
      };
    }
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
      <ScannerHeader title="Create New Reference" />

      {/* Form Container */}
      <div className="border-[#64F675] border rounded-xl p-6 sm:p-8 md:p-10 bg-white shadow-sm my-10 sm:my-14">
        {/* Step Heading */}
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-[#0EA800] text-lg sm:text-xl font-semibold">
            Step 1:
          </h2>
          <p className="text-black text-base sm:text-lg font-medium mt-1">
            Property Owner Information
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 sm:space-y-8 md:px-8 lg:px-28"
        >
          {/* Full Name */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-40 text-gray-700 font-medium text-sm sm:text-base">
              Full Name
            </label>
            <div className="flex-1 w-full">
              <input
                {...register("ownerName", { required: "Full name is required" })}
                placeholder="enter full name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />
              {errors.ownerName && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">
                  {errors.ownerName.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-40 text-gray-700 font-medium text-sm sm:text-base">
              Phone
            </label>
            <div className="flex-1 w-full">
              <input
                {...register("ownerPhone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10,15}$/,
                    message: "Enter a valid phone number",
                  },
                })}
                placeholder="enter phone number"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />
              {errors.ownerPhone && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">
                  {errors.ownerPhone.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-40 text-gray-700 font-medium text-sm sm:text-base">
              Email
            </label>
            <div className="flex-1 w-full">
              <input
                type="email"
                {...register("ownerEmail", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                placeholder="enter email address"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />
              {errors.ownerEmail && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">
                  {errors.ownerEmail.message as string}
                </p>
              )}
            </div>
          </div>

          {/* How to Contact */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-40 text-gray-700 font-medium text-sm sm:text-base">
              How to Contact
            </label>
            <div className="flex-1 w-full">
              <select
                {...register("howToContact", {
                  required: "Select a contact method",
                })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-600 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              >
                <option value="">select</option>
                <option value="phone">Phone</option>
                <option value="email">Email</option>
              </select>
              {errors.howToContact && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">
                  {errors.howToContact.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Property Address */}
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 lg:gap-4">

            <div className="flex-1 w-full">
              {/* AIzaSyBaJYAi23RdaFYGZTlppT3_xK-WWw0Z8wM */}
              {/* AIzaSyC0vcu3MtubW_o4PSOSNHez-UVM5A4yEnE */}
              <Script
                strategy="afterInteractive"
                src={`https://maps.googleapis.com/maps/api/js?key=AIzaSyC0vcu3MtubW_o4PSOSNHez-UVM5A4yEnE&libraries=places`}
                onLoad={() => setIsLoaded(true)}
              />
              <label className="block text-xs font-medium mb-1">Address</label>
              <div className="w-full flex-1">
                {isLoaded ? (
                  <Autocomplete
                    onLoad={(autocomplete) => {
                      autocompleteRef.current = autocomplete;
                    }}
                    onPlaceChanged={handlePlaceChanged}
                    options={{
                      types: ["geocode", "establishment"],
                      fields: ["address_components", "formatted_address", "geometry", "name"],
                      componentRestrictions: { country: "au" },
                    }}>
                    <input
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Type full address...."
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
                    />

                  </Autocomplete>
                ) : (
                  ''
                )}
                {errors.address && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">
                    {errors.address.message as string}
                  </p>
                )}
              </div>
            </div>

            {/* house no unit */}
            <div className="flex-1 w-full">
              <label className="block text-xs font-medium mb-1">Apartment / Suite / Unit (Optional)</label>
              <input

                value={house}
                onChange={(e) => setHouse(e.target.value)}
                placeholder="e.g. Apt 5B, Unit 12..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />

            </div>

            {/* city */}
            <div className="flex-1 w-full">
              <label className="block text-xs font-medium mb-1">City / suburban</label>
              <input

                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="type city...."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />

            </div>



            {/* state */}
            <div className="flex-1 w-full">
              <label className="block text-xs font-medium mb-1">State</label>
              <input

                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="type state name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />

            </div>

            {/* post code */}
            <div className="flex-1 w-full">
              <label className="block text-xs font-medium mb-1">post Code</label>
              <input

                value={postCode}
                onChange={(e) => setpostCode(e.target.value)}
                placeholder="type post code...."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />

            </div>
          </div>

          {/* Next Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="bg-[#0EA800] cursor-pointer hover:bg-[#0e9e01] text-white font-medium px-10 sm:px-20 py-2 rounded-full transition-all text-sm sm:text-base"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
