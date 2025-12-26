

const BusinessContent = ({ data }: { data: any }) => {
  return (
    <div className="space-y-4 sm:space-y-5 md:space-y-6 w-full lg:flex-1">
      <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0 lg:w-[80%]">
        <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
          Address
        </div>
        <div className="text-gray-900 break-words sm:ml-2 font-semibold text-lg">
          <span className="hidden sm:inline">: </span>{data?.data?.address}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
        <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
          Owner's Name
        </div>
        <div className="text-gray-900 break-words sm:ml-2">
          <span className="hidden sm:inline">: </span>{data?.data?.ownerName}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
        <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
          Phone
        </div>
        <div className="text-gray-900 break-words sm:ml-2">
          <span className="hidden sm:inline">: </span>{data?.data?.ownerPhone}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
        <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
          Email
        </div>
        <div className="text-gray-900 break-words sm:ml-2">
          <span className="hidden sm:inline">: </span>{data?.data?.ownerEmail}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
        <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
          Contact Through
        </div>
        <div className="text-gray-900 break-words sm:ml-2">
          <span className="hidden sm:inline">: </span>{data?.data?.howToContact}
        </div>
      </div>

      {/* more details after give input */}
      {
        data?.data?.status !== 'created' ? (
          <div className="space-y-4 sm:space-y-5 md:space-y-6 pt-4">

            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
              <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                Referral Fee
              </div>
              <div className="text-gray-900 break-words sm:ml-2">
                <span className="hidden sm:inline">: </span>{data?.data?.ReferralFee || 345600}$
              </div>
            </div>


            <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
              <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                Reciver Signature
              </div>
              <div className="text-gray-900 break-words sm:ml-2">
                <div className="flex items-start gap-2">
                  <span className="hidden sm:inline">: </span>
                  <img width={250} src={data?.data?.receiverSignature} alt="" />
                </div>
              </div>
            </div>
            {
              data?.data?.senderSignature ? <div className="flex flex-col sm:flex-row text-xs sm:text-sm md:text-base gap-1 sm:gap-0">
                <div className="text-gray-700 sm:min-w-[140px] md:min-w-[180px] font-medium">
                  owner Signature
                </div>
                <div className="text-gray-900 break-words sm:ml-2">
                  <div className="flex items-start gap-2">
                    <span className="hidden sm:inline">: </span>
                    <img width={250} src={data?.data?.senderSignature} alt="" />
                  </div>
                </div>
              </div> : ''
            }
          </div>
        ) : ''
      }


    </div>
  );
};

export default BusinessContent;