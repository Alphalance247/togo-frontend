import { Layout } from "./components";
import { useSelector } from "react-redux";
import { usePagination } from "@/hooks/useQueryPagination";
import { getToursList } from "@/services/admin";
import { useState } from "react";
const TourByTogo = () => {
    const { token } = useSelector((state) => state.user);
    const [order, setOrder] = useState("recent");
    const [query, setQuery] = useState("");
    const {} = usePagination(["tours", token, order, query], (queryParams) => {
        const { page, pageSize } = queryParams;
        return getToursList(token, order, query, page, pageSize);
    }
    , {
        initialPageSize: 10,
        // queryOptions: {
        //     keepPreviousData: true,
        //     staleTime: 5 * 60 * 1000,
        // },
    });

    return (
        <Layout
            pageTitle="Tour By Togo"
            pageSubtitle="Set Up Automated and Scheduled Notifications"
        >
            {/* <div className="p-8 bg-white w-[990px] h-[780px] poppins rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Scheduled Notifications</h2>
                </div>
                <div className="flex space-x-4 mb-4">
                    <button
                        onClick={() => handleRecipientTypeChange("all")}
                        className={`${
                            recipientType === "all"
                                ? "text-yellow-500 border-b-2 border-yellow-500"
                                : "text-gray-500"
                        }`}
                    >
                        All
                    </button>
                </div>
            </div> */}
        </Layout>
    )
}
 export default TourByTogo;