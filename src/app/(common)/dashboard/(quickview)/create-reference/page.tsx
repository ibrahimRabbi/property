"use client";
import { useCreateReferanceMutation } from "@/redux/baseApi";
import qrCode from "../../../../../../public/qr.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";

type FormValues = {
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  howToContact: string;
  postalCode: string;
  address: string;
};

export default function PropertyOwnerForm() {
  const { register, handleSubmit, formState: { errors }, } = useForm<FormValues>();
  const [create] = useCreateReferanceMutation()
  const router = useRouter();




  const onSubmit: SubmitHandler<FormValues> = async (data) => {
   
    try {
      const created = await create(data).unwrap()

      if (created?.code === 201) {
        toast.success(created?.message)
        router.push(`/dashboard/select-user?referId=${created?.data?._id}`);
      }
     
    } catch (err: any) {
      toast.error(err?.data?.message || 'something went wrong')
    }

  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
      {/* Header */}
      <div className="border-b-4 border-green-500 w-full flex items-center justify-between">
        <p className="text-[#0EA800] font-medium text-xl sm:text-2xl">
          Send New Reference
        </p>
        <Image src={qrCode} alt="qr" className="w-14 h-14 sm:w-16 sm:h-16" />
      </div>

      {/* Form Container */}
      <div className="border-[#64F675] border rounded-xl p-6 sm:p-8 md:p-10 bg-white shadow-sm mt-10 sm:mt-14">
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
                placeholder="enter first name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />
              {errors.ownerName && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">
                  {errors.ownerName.message}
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
                  {errors.ownerPhone.message}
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
                  {errors.ownerEmail.message}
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
                  {errors.howToContact.message}
                </p>
              )}
            </div>
          </div>

          {/* Property Address */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-40 text-gray-700 font-medium text-sm sm:text-base">
              Property Address
            </label>
            <div className="flex flex-col sm:flex-row flex-1 gap-2 w-full">
              <select
                {...register("postalCode", { required: "Post code is required" })}
                className="border border-gray-300 rounded-md px-3 py-2 text-gray-600 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71] w-full sm:w-40"
              >
                <option value="">Post Code</option>
                <option value="1212">1212</option>
                <option value="1414">1414</option>
              </select>
              <input
                {...register("address", { required: "Address is required" })}
                placeholder="Address"
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#2ecc71]"
              />
            </div>
            {(errors.postalCode || errors.address) && (
              <p className="text-red-500 text-xs sm:text-sm mt-1 sm:ml-40">
                {errors.postalCode?.message || errors.address?.message}
              </p>
            )}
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
