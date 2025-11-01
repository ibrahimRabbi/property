"use client";

import { useConnectedListQuery } from "@/redux/baseApi";
import { Scan, ScanQrCode } from "lucide-react";

export default function page() {
  const { data: connectedList } = useConnectedListQuery({});
  console.log(connectedList);
  const data = [
    { name: "Ryan Charmer", number: "45839", role: "Agent", postCode: "1212", address: "Darling Road", incomingRefer: "5", outgoingRefer: "3" },
    { name: "Ryan Charmer", number: "45839", role: "Business", postCode: "1212", address: "Darling Road", incomingRefer: "8", outgoingRefer: "2" },
    { name: "Ryan Charmer", number: "45839", role: "Agent", postCode: "1212", address: "Darling Road", incomingRefer: "12", outgoingRefer: "7" },
    { name: "Ryan Charmer", number: "45839", role: "Business", postCode: "1212", address: "Darling Road", incomingRefer: "4", outgoingRefer: "6" },
  ];

  return (
    <div className="w-full px-4 md:px-0 mb-10">

      <div className='border-b-4 border-green-500 w-full flex items-center justify-between'>
        <p className='text-green-500 font-medium text-2xl'>Scan A user</p>
        <ScanQrCode className="size-12 text-gray-600 mb-2" />
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-md shadow-sm overflow-hidden border border-gray-100 mt-10">
        <table className="min-w-full text-sm font-poppins">
          <thead>
            <tr className="bg-[#0EA800] text-white text-left">
              <th className="py-3 px-4 font-semibold">Name</th>
              <th className="py-3 px-4 font-semibold">Number</th>
              <th className="py-3 px-4 font-semibold">Role</th>
              <th className="py-3 px-4 font-semibold">Post Code</th>
              <th className="py-3 px-4 font-semibold">Address</th>
              <th className="py-3 px-4 font-semibold">incomingRefer</th>
              <th className="py-3 px-4 font-semibold">outgoingRefer</th>
              <th className="py-3 px-4 font-semibold text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-[#f8fff8]" : "bg-white border-t border-gray-100"}
              >
                <td className="py-3 px-4 text-gray-800">{item.name}</td>
                <td className="py-3 px-4 text-gray-800">{item.number}</td>
                <td className="py-3 px-4 text-gray-800">{item.role}</td>
                <td className="py-3 px-4 text-gray-800">{item.postCode}</td>
                <td className="py-3 px-4 text-gray-800">{item.address}</td>
                <td className="py-3 px-4 text-gray-800">{item.incomingRefer}</td>
                <td className="py-3 px-4 text-gray-800">{item.outgoingRefer}</td>
                <td className="py-3 px-4 text-center">
                  <button className="bg-[#8ae234] hover:bg-[#78d130] text-white text-sm px-4 py-1.5 rounded-md transition-all">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet Card View */}
      <div className="lg:hidden space-y-4">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
          >
            {/* Card Header with Name and Role Badge */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
              <div>
                <div className="text-base font-semibold text-gray-600">
                  Name
                </div>
                <div className="text-lg font-bold text-gray-900 mt-1">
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
                <span className="text-sm font-semibold text-gray-600">Post Code</span>
                <span className="text-sm text-gray-800">{item.postCode}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Address</span>
                <span className="text-sm text-gray-800">{item.address}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Address</span>
                <span className="text-sm text-gray-800">{item.incomingRefer}</span>
              </div>

              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Address</span>
                <span className="text-sm text-gray-800">{item.outgoingRefer}</span>
              </div>


            </div>
          </div>
        ))}
      </div>
    </div>
  );
}