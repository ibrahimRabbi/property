"use client";

import { useConnectedListQuery, useDeleteConnectListMutation } from "@/redux/baseApi";
import ScannerHeader from "../_component/ScannerHeader";
import Swal from "sweetalert2";
import toast from "react-hot-toast";




export default function page() {
  const { data: connectedList, refetch } = useConnectedListQuery({});
  const [deleteConnection] = useDeleteConnectListMutation()
  //  console.log(connectedList?.data)


  const deleteHandler = async (id: string) => {
    try {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then(async (result) => {
        if (result.isConfirmed) {
          const deleting = await deleteConnection(id).unwrap()
          if (deleting?.code === 200) {
            Swal.fire({
              title: "Deleted!",
              text: deleting?.message,
              icon: "success"
            });
            refetch()
          }

        }
      });
    } catch (err: any) {
      toast.error(err?.data?.message || 'faild to delete connection')
    }

  }




  return (
    <div className="w-full px-4 md:px-0 mb-10">

      <ScannerHeader title="Connected List" />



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
              <th className="py-3 px-4 font-semibold text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {connectedList?.data && connectedList.data.length > 0 ? (
              connectedList.data.map((item: any, idx: number) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-[#f8fff8]" : "bg-white border-t border-gray-100"}
                >
                  <td className="py-3 px-4 text-gray-800">{item.name}</td>
                  <td className="py-3 px-4 text-gray-800">{item.phone}</td>
                  <td className="py-3 px-4 text-gray-800">{item.role}</td>
                  <td className="py-3 px-4 text-gray-800">{item.postalCode}</td>
                  <td className="py-3 px-4 text-gray-800">{item.address}</td>
                  <td className="py-3 px-4 text-center">
                    <button onClick={() => deleteHandler(item?._id)} className="bg-red-500 hover:bg-red-600 cursor-pointer text-white text-sm px-4 py-1.5 rounded-md transition-all">
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-lg font-semibold text-gray-600">No Connected List Found</p>
                    <p className="text-sm text-gray-500 mt-1">There are no connections available at the moment.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet Card View */}
      <div className="lg:hidden space-y-4 mt-10">
        {connectedList?.data && connectedList.data.length > 0 ? (
          connectedList.data.map((item: any, idx: number) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
            >
              {/* Card Header with Name and Role Badge */}
              <div className="bg-[#0EA800] px-4 py-3 flex justify-between items-center">
                <div className="text-base font-semibold text-white">
                  {item.name}
                </div>
                <span className="bg-white text-[#0EA800] px-3 py-1 rounded-full text-xs font-semibold">
                  {item.role}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm font-semibold text-gray-600">Number</span>
                  <span className="text-sm text-gray-800">{item.phone}</span>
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
                  <button 
                    onClick={() => deleteHandler(item?._id)} 
                    className="w-full bg-red-500 hover:bg-red-600 cursor-pointer text-white text-sm px-4 py-2 rounded-md transition-all"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
            <div className="flex flex-col items-center justify-center text-gray-400">
              <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-lg font-semibold text-gray-600">No Connected List Found</p>
              <p className="text-sm text-gray-500 mt-1 text-center">There are no connections available at the moment.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}