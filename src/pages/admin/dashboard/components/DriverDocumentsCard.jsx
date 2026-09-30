import React from "react";
import { Button } from "@/components/ui/button";
import { IoIosMore } from "react-icons/io";
import { useQuery } from "@tanstack/react-query";
import { getDriverDocuments } from "@/services/admin";

const DriverDocumentsCard = ({ driverId, token }) => {
  console.log("Driver ID:", driverId);
  console.log("Token:", token);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["driverDocuments", driverId],
    queryFn: () => getDriverDocuments(token, driverId),
    onError: (error) => {
      console.error("Error fetching driver documents:", error);
    },
  });

  const fallbackDocuments = [
    {
      id: 0,
      name: "Driver License",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "128 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 1,
      name: "National ID Card",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "90 Kb",
      verificationStatus: "Declined",
    },
    {
      id: 2,
      name: "Driver License",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "128 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 3,
      name: "National ID Card",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "90 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 4,
      name: "Driver License",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "128 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 5,
      name: "National ID Card",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "90 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 6,
      name: "Driver License",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "128 Kb",
      verificationStatus: "Verified",
    },
    {
      id: 7,
      name: "National ID Card",
      lastModified: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      documentSize: "90 Kb",
      verificationStatus: "Verified",
    },
  ];

  const documents =
    data && Array.isArray(data) && data.length ? data : fallbackDocuments;

  return (
    <div className="bg-white rounded-[11px] rounded-t-3xl pb-6 overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="8" className="py-3 px-4 text-left">
              <div className="flex flex-wrap justify-between items-center gap-2">
              <h2 className="text-lg font-semibold">Documents</h2>
                <div className="flex flex-wrap items-center gap-4">
                  <Button className="bg-[#1D1E1D] text-[#fff] hover:bg-[#FFF] hover:text-[#1D1E1D]">
                    Approve Driver
                  </Button>
                  <Button className="bg-transparent shadow-transparent  text-[#1D1E1D] border border-[#1D1E1D]] outline-none hover:text-white">
                    Decline Submission
                  </Button>
                </div>
              </div>
            </th>
          </tr>
          <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Document Name
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Last Modified
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Document Size
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Verification Status
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Action</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-[10.26px] font-light">
          {documents.map((document) => (
            <tr
              key={document.id}
              className="border-b border-gray-200 hover:bg-gray-100 cursor-pointer"
            >
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {document.name}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                <div>{document.lastModified.date}</div>
                <div>{document.lastModified.time}</div>
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {document.documentSize}
              </td>

              <td
                className={`py-2 px-4 text-left ${
                  document.verificationStatus === "Verified"
                    ? "text-green-500"
                    : "text-red-500"
                } whitespace-nowrap`}
              >
                {document.verificationStatus}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                <IoIosMore size={20} className="" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DriverDocumentsCard;