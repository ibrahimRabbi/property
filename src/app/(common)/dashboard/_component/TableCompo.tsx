"use client";

import { useGetAllReferenceQuery } from "@/redux/baseApi";
import Link from "next/link";
import { useState } from "react";

const roles = ["All Roles", "Agent", "Business"];
const referrers = ["All Referrers", "Sent", "Received"];

export default function ResponsiveRecordsTable({ data }: { data: any }) {
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedReferrer, setSelectedReferrer] = useState("All Referrers");

  return (
    <div className="w-full px-4 md:px-0">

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
            {data?.map((item: any, idx: number) => (
              <tr
                key={idx}
                className={
                  idx % 2 === 0
                    ? "bg-[#f7fff7]"
                    : "bg-white border-t border-gray-100"
                }
              >
                <td className="py-3 px-4 text-gray-800">
                  {item?.type === 'sent' ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={item?.receiver?.profileImage}
                        className="w-10 h-10 rounded-full object-cover"
                        alt="user Image"
                      />
                      <div>
                        <div className="font-medium text-sm">{item?.receiver?.name}</div>
                        <p className="text-zinc-500 text-xs">{item?.receiver?.email}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <img
                        src={item?.sender?.profileImage || 'https://res.cloudinary.com/dymnrefpr/image/upload/v1757822614/qzvkz2mczodyvwasqtlk.jpg'}
                        className="w-10 h-10 rounded-full object-cover ring-1"
                        alt="user Image"
                      />
                      <div>
                        <div className="font-medium text-sm">{item?.sender?.name}</div>
                        <p className="text-zinc-500 text-xs">{item?.sender?.email}</p>
                      </div>
                    </div>
                  )}
                </td>
                <td className="py-3 px-4 text-gray-800">{item.ownerPhone}</td>
                <td className="py-3 px-4 text-gray-800">
                  {item.type === 'sent' ? item.sender?.role : item?.receiver?.role}
                </td>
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

            {data?.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center text-gray-500 py-6 italic">
                  No data found for selected filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4 mt-6">
        {data?.map((item: any, idx: number) => (
          <div key={idx} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
              <div>
                <div className="text-sm font-semibold text-gray-600">Name</div>
                <div className="text-base font-bold text-gray-900 mt-1">
                  {item?.name || (item?.type === 'sent' ? item?.receiver?.name : item?.sender?.name)}
                </div>
              </div>
              <div>
                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${item.role === "Agent" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}`}>
                  {item.role}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Number</span>
                <span className="text-sm text-gray-800">{item.ownerPhone}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Referrer</span>
                <span className="text-sm text-gray-800">{item.type}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Post Code</span>
                <span className="text-sm text-gray-800">{item.postalCode}</span>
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

        {data?.length === 0 && (
          <div className="text-center text-gray-500 py-8 italic">
            No data found for selected filters
          </div>
        )}
      </div>
    </div>
  );
}
