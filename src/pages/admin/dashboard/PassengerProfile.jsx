import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getPassengerData } from "@/services/admin";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "./components";
import PassengerProfileCard from "./components/PassengerProfileCard";
import { PassengerRides } from "./components/PassengerRides";
import { PassengerActivities } from "./components/PassengerActivities";
import usePagination from "@mui/material/usePagination/usePagination";
const PassengerProfile = () => { 
    const { userId } = useParams();

    const { token } = useSelector((state) => state.user);
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["passengerProfile", userId],
        queryFn: () => getPassengerData(token, userId),
        onError: (error) => {
            console.error("Error fetching passenger data:", error);
        },
    });
  
    return (
        <div>
            <Layout
                pageTitle="Passenger Profile"
                pageSubtitle="Overview of Passenger Information"
            >
                
                {isError && (
                    <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">
                        {error?.message || "Failed to load passenger data"}
                    </div>
                )}
                {!isLoading && data && <PassengerProfileCard data={data} />}
                {!isLoading && !isError && !data && (
                    <div className="rounded-[10px] bg-white p-8 text-center text-sm text-gray-400">
                        No passenger data available.
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-4 mt-8 gap-4 min-w-0">
                    <div className="md:col-span-3 min-w-0">
                        <PassengerRides/>
                    </div>
                    <div className="min-w-0">
                       <PassengerActivities/>
                    </div>
                </div>
            </Layout>
        </div>
    )
}
export default PassengerProfile;