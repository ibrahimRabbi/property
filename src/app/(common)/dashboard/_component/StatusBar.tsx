export default function StatusBar() {
    const statuses = [
        {
            count: 3,
            label: "New Lead",
            value: "$567",
            bgColor: "bg-[#B144E4]",
        },
        {
            count: 3,
            label: "Accepted",
            value: "$567",
            bgColor: "bg-[#CF44E4]",
        },
        {
            count: 3,
            label: "Listed",
            value: "$567",
            bgColor: "bg-[#4464E4]",  
        },
        {
            count: 3,
            label: "Sold",
            value: "$567",
            bgColor: "bg-[#2AB86A]",
        },
        {
            count: 3,
            label: "Settled",
            value: "$567",
            bgColor: "bg-[#E48F44]",
        },
        {
            count: 3,
            label: "Paid",
            value: "$567",
            bgColor: "bg-[#E4BF44]", 
        }
    ];

    return (
        <div className="px-4 md:px-6 lg:px-4 mt-8 md:mt-12 lg:mt-16 w-full">
            {/* Desktop View - Overlapping Cards */}
            <div className="hidden lg:flex items-start justify-center w-full mx-auto">
                {statuses.map((status, index) => (
                    <div
                        key={index}
                        className={`${status.bgColor} rounded-4xl -ml-14 first:ml-0 px-4 py-2 flex items-center gap-3 relative w-[270px] hover:scale-105 hover:z-10 transition-transform duration-300`}
                    >
                        {/* Count Badge */}
                        <div className="w-16 h-16 rounded-full bg-[rgba(230,230,230,0.6)] text-white flex items-center justify-center text-4xl font-bold">
                            {status.count}
                        </div>

                        {/* Status Info */}
                        <div className="flex flex-col">
                            <span className="text-lg text-white opacity-90 font-medium">
                                {status.label}
                            </span>
                            <span className="text-sm text-white opacity-75">
                                Value: {status.value}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tablet View - 2 Columns Grid */}
            <div className="hidden md:grid lg:hidden grid-cols-2 gap-4 max-w-4xl mx-auto">
                {statuses.map((status, index) => (
                    <div
                        key={index}
                        className={`${status.bgColor} rounded-2xl px-4 py-3 flex items-center gap-3`}
                    >
                        {/* Count Badge */}
                        <div className="w-14 h-14 rounded-full bg-[rgba(230,230,230,0.6)] text-white flex items-center justify-center text-3xl font-bold">
                            {status.count}
                        </div>

                        {/* Status Info */}
                        <div className="flex flex-col">
                            <span className="text-base text-white opacity-90 font-medium">
                                {status.label}
                            </span>
                            <span className="text-sm text-white opacity-75">
                                Value: {status.value}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile View - Stacked Cards */}
            <div className="md:hidden space-y-3 max-w-md mx-auto">
                {statuses.map((status, index) => (
                    <div
                        key={index}
                        className={`${status.bgColor} rounded-2xl px-4 py-3 flex items-center gap-3 shadow-md`}
                    >
                        {/* Count Badge */}
                        <div className="w-12 h-12 rounded-full bg-[rgba(230,230,230,0.6)] text-white flex items-center justify-center text-2xl font-bold">
                            {status.count}
                        </div>

                        {/* Status Info */}
                        <div className="flex flex-col">
                            <span className="text-base text-white opacity-90 font-medium">
                                {status.label}
                            </span>
                            <span className="text-xs text-white opacity-75">
                                Value: {status.value}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}