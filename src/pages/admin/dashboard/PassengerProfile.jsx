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
    const { data, isLoading, error } = useQuery({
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
                
                {!isLoading && <PassengerProfileCard props={data} />}
                <div className="grid grid-cols-1 md:grid-cols-4 mt-8 gap-4">
                    <div className="md:col-span-3">
                        <PassengerRides/>
                    </div>
                    <div>
                       <PassengerActivities/>
                    </div>
                </div>
            </Layout>
        </div>
    )
}
export default PassengerProfile;