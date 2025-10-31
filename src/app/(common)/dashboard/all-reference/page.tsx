"use client";
import Image from "next/image";
import React, { useState } from "react";
import qrCode from '../../../../../public/qr.svg'
import { Search } from "lucide-react";
import Link from "next/link";
import { useGetAllReferenceQuery } from "@/redux/baseApi";

interface Person {
  name: string;
  number: string;
  role: string;
  postCode: string;
  address: string;
  referrer: string;
}

const roles = ["All Roles", "Agent", "Business"];
const referrers = ["All Referrers", "Sent", "received"];



const TableWithInlineFilters = () => {
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedReferrer, setSelectedReferrer] = useState("All Referrers");
  const {data} = useGetAllReferenceQuery({})

  
  const filteredData = data?.data.filter((item:any) => {
    const matchRole =
      selectedRole === "All Roles" || item.role === selectedRole;
    const matchReferrer =
      selectedReferrer === "All Referrers" ||
      item.referrer === selectedReferrer;
    return matchRole && matchReferrer;
  });

  return (
    <section className="w-full pb-10">
      {/* Header */}
      <div className='border-b-4 border-green-500 w-full flex items-end justify-between gap-3 pb-3'>
        <p className='text-[#0EA800] font-medium text-xl md:text-2xl'>All Reference</p>
        <Image src={qrCode} alt='qr' className="w-12 h-12" />
      </div>

  {/* Search Bar */}
      <div className="relative mt-6 lg:mt-12 flex items-center justify-end">
        <input
          type="text"
          placeholder="Search Agent"
          className="w-full sm:w-[60%] md:w-[40%] lg:w-[30%] py-2 md:py-3 pl-4 pr-12 text-sm text-gray-600 bg-gray-50 rounded-4xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 md:w-12 rounded-full bg-green-500 h-[90%] md:h-[95%] flex items-center justify-center">
          <Search className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </button>
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden mt-6 space-y-3">
        <div className="flex items-center justify-center gap-3">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {roles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
          <select
            value={selectedReferrer}
            onChange={(e) => setSelectedReferrer(e.target.value)}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {referrers.map((ref) => (
              <option key={ref}>{ref}</option>
            ))}
          </select>
        </div>
      </div>

    
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto mt-6">
        <table className="min-w-full text-sm font-poppins border-collapse">
          <thead>
            <tr className="bg-[#0EA800] text-white text-left">
              <th className="py-3 px-4 font-semibold">User</th>
              <th className="py-3 px-4 font-semibold">Number</th>

              {/* Role Header with inline dropdown */}
              <th className="py-3 px-4 font-semibold">
                <div className="flex items-center gap-2">
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="text-white text-xs rounded-md px-1.5 py-0.5 focus:outline-none bg-[#0EA800] cursor-pointer"
                  >
                    {roles.map((role) => (
                      <option key={role} className="text-black">{role}</option>
                    ))}
                  </select>
                </div>
              </th>

              {/* Referrer Header with inline dropdown */}
              <th className="py-3 px-4 font-semibold">
                <div className="flex items-center gap-2">
                  <select
                    value={selectedReferrer}
                    onChange={(e) => setSelectedReferrer(e.target.value)}
                    className="text-white text-xs rounded-md px-1.5 py-0.5 focus:outline-none bg-[#0EA800] cursor-pointer"
                  >
                    {referrers.map((ref) => (
                      <option key={ref} className="text-black">{ref}</option>
                    ))}
                  </select>
                </div>
              </th>

              <th className="py-3 px-4 font-semibold">Post Code</th>
              <th className="py-3 px-4 font-semibold">Address</th>
              <th className="py-3 px-4 font-semibold text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {data?.data.map((item:any, idx:number) => (
              <tr
                key={idx}
                className={
                  idx % 2 === 0
                    ? "bg-[#f7fff7]"
                    : "bg-white border-t border-gray-100"
                }
              >
                <td className="py-3 px-4 text-gray-800">
                  {
                    item?.type === 'sent' ? <div className="flex items-center gap-2">
                      <img src={item?.receiver?.profileImage} className="w-10 h-10 rounded-full object-cover" alt="user Image" />
                  <div>
                    <div className="font-medium text-sm">{item?.receiver?.name}</div>
                    <p className="text-zinc-500 text-xs">{item?.receiver?.email}</p>
                  </div>
                    </div> : <div className="flex items-center gap-2">
                      <img src={item?.sender?.profileImage} className="w-10 h-10 rounded-full object-cover" alt="user Image" />
                  <div>
                    <div className="font-medium text-sm">{item?.sender?.name}</div>
                    <p className="text-zinc-500 text-xs">{item?.sender?.email}</p>
                  </div>
                    </div>
                  }
                </td>
                <td className="py-3 px-4 text-gray-800">{item.ownerPhone}</td>
                <td className="py-3 px-4 text-gray-800">{item.type === 'sent'? item.sender?.role:item?.receiver?.role}</td>
                <td className="py-3 px-4 text-gray-800">{item.type}</td>
                <td className="py-3 px-4 text-gray-800">{item.postalCode}</td>
                <td className="py-3 px-4 text-gray-800">{item.address}</td>
                <td className="py-3 px-4 text-center">
                  <Link href={`/dashboard/all-reference/${item?.type}?id=${item?._id}`}>
                    <button className="bg-[#8ae234] hover:bg-[#78d130] text-white text-sm px-4 py-1.5 rounded-md transition-all">
                      View Details
                    </button>
                  </Link>
                </td>
              </tr>
            ))}

            {data?.data.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="text-center text-gray-500 py-6 italic"
                >
                  No data found for selected filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4 mt-6">
        {data?.data.map((item:any, idx:number) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
          >
            {/* Card Header */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
              <div>
                <div className="text-sm font-semibold text-gray-600">Name</div>
                <div className="text-base font-bold text-gray-900 mt-1">
                  {item.name}
                </div>
              </div>
              <div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${item.role === "Agent"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-100 text-blue-800"
                  }`}>
                  {item.role}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Number</span>
                <span className="text-sm text-gray-800">{item.number}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Referrer</span>
                <span className="text-sm text-gray-800">{item.referrer}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Post Code</span>
                <span className="text-sm text-gray-800">{item.postCode}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Address</span>
                <span className="text-sm text-gray-800 text-right">{item.address}</span>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link href={`/dashboard/all-reference/${item?.type}?id=${item?._id}`}>
                  <button className="w-full bg-[#8ae234] hover:bg-[#78d130] text-white text-sm font-semibold px-4 py-3 rounded-lg transition-all shadow-sm hover:shadow-md">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {data?.data?.length === 0 && (
          <div className="text-center text-gray-500 py-8 italic">
            No data found for selected filters
          </div>
        )}
      </div>
    </section>
  );
};

export default TableWithInlineFilters;