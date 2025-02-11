import { useState } from "react";

import { Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const PassengerWaitForRiderNotification = ({isWaitForRider}) => {

  return (
    isWaitForRider && (
      <div className="fixed z-[100] bottom-0 w-full min-h-screen bg-black bg-opacity-10 flex items-end justify-center">
        <Card
          className={`w-full max-w-[640px] h-[400px] relative rounded-none rounded-t-[32px] animate-slide-up`}
        >
          <CardContent className="pt-16 pb-8 text-center space-y-6 max-w-md mx-auto flex flex-col items-center justify-center h-full">
            <div
              className={`bg-sky-100 text-sky-500 w-16 h-16 rounded-full flex items-center justify-center`}
            >
              <Bell className="h-6 w-6 animate-ping" />
            </div>
            <p className="text-[14.75px] font-medium">
              Please, wait for driver to accept your ride order, then, proceed
              to pay.
            </p>
            {/* <button
              onClick={handleButtonClick}
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
            >
              Yes confirmed!
            </button> */}
          </CardContent>
        </Card>
      </div>
    )
  );
};

export default PassengerWaitForRiderNotification;
