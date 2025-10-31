"use client";
import Image from "next/image";
import qrCode from "../../../../../../public/qr.svg";
import { Search } from "lucide-react";
import { useAssignReciverMutation, useGetAgentHistoryWithSearchQuery } from "@/redux/baseApi";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";

const SelectUserClient = () => {
    const [userName, setUserName] = useState('')
    const [agentId, setAgentId] = useState('')
    const { data, refetch } = useGetAgentHistoryWithSearchQuery({ name: userName })
    const [assignReciver] = useAssignReciverMutation()
    const router = useRouter();
    const queryParams = useSearchParams()
    const id = queryParams.get('referId')

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserName(e?.target?.value)
        refetch()
    }


    const selectAgentHandler = (id: string) => {
        setAgentId(id)
    }

    const sendReferHandler = async () => {
        try {
            const assign = await assignReciver({ referId: id, data: { receiverId: agentId } }).unwrap()
            console.log(assign)
            if (assign?.code === 200) {
                toast.success(assign?.message)
                router.push("/dashboard/all-reference");
            }
        } catch (err: any) {
            toast.error(err?.data?.message || 'something went wrong')
        }
    }

    return (
        <div className="px-4 md:px-8 lg:px-16 py-8">
            {/* Header */}
            <div className="border-b-4 border-green-500 w-full flex items-center justify-between">
                <p className="text-[#0EA800] font-medium text-xl sm:text-2xl">
                    Send New Reference
                </p>
                <Image src={qrCode} alt="qr" className="w-12 h-12 sm:w-auto sm:h-auto" />
            </div>

            <div className="mt-10">
                {/* Search Bar */}
                <div className="relative mb-8 flex items-center justify-end">
                    <input
                        type="text"
                        placeholder="Search Agent"
                        value={userName}
                        onChange={onChangeHandler}
                        className="w-full max-w-lg py-3 pl-4 pr-12 text-sm text-gray-600 bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 transition">
                        <Search className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6 text-center sm:text-left">
                    Recent Connected Agents
                </h2>

                {/* Agents List */}
                <div className="space-y-3 sm:space-y-4">
                    {data?.data.map((agent: any, index: number) => (
                        <div
                            key={index}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between  "
                        >
                            <div onClick={() => selectAgentHandler(agent?._id)} className={`flex ${agentId === agent?._id ? 'bg-green-100' : ''} items-center gap-3 sm:gap-4 cursor-pointer  w-full p-2 rounded-2xl duration-100`}>
                                <span className="text-gray-400 text-sm">{index + 1}.</span>
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">

                                    <img
                                        src={`https://i.pravatar.cc/150?img=${index + 1}`}
                                        alt={agent.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className="text-gray-900 text-sm sm:text-base font-medium">
                                    {agent.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>


                {/* Send Refer Button */}
                <div className="flex justify-center mt-12">
                    <button onClick={sendReferHandler} className="w-full cursor-pointer sm:w-[60%] md:w-[40%] lg:w-[25%] border-0 bg-[#0EA800] text-white py-3 rounded-full font-medium text-base hover:bg-green-600 transition-colors shadow-lg">
                        Send Refer
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SelectUserClient;
