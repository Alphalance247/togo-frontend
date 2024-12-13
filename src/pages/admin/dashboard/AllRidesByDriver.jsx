import React from "react";
import { Layout } from "./components";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";

const AllRidesByDriver = () => {
  const rides = [
    {
      id: "12345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "In-progress",
    },
    {
      id: "13345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "14345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "15345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "16345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "17345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "18345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19445-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19545-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19645-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19745-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
  ];
  return (
    <div>
      <Layout
        pageTitle="All Rides By Driver"
        pageSubtitle="Insight Into Driver Activities"
      >
        <table className="min-w-full bg-white rounded-[11px] ">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">Rides</h2>

                  <div className="flex items-center gap-5">
                    <select className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10">
                      <option>Recent</option>
                      <option>Older</option>
                    </select>
                    <div>
                      <CiSearch className="w-7 h-7 text-[#B1B1B1]" />
                    </div>
                    <div>
                      <img src={Funnel} alt="" />
                    </div>
                  </div>
                </div>
              </th>
            </tr>
            <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
              <th className="py-3 px-4 text-left whitespace-nowrap">Ride ID</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">Date</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Pick-up
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Drop-off
              </th>
              
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Ride Type
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Payment
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Vehicle Type
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Ride Status
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-[10.26px] font-light">
            {rides.map((rider, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.id}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  <div>{rider.rideDate.date}</div>
                  <div>{rider.rideDate.time}</div>
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.pickup}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.dropOff}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.rideType}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.payment}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {rider.vehicleType}
                </td>
                <td
                  className={`px-4 text-center  h-[20px] whitespace-nowrap`}
                >
                  <p className={`h-7 w-[70px] rounded-lg flex items-center justify-center ${
                    rider.status === "Completed" ? "bg-[#DFF5E0] text-[#218B26]" : "bg-[#FCF8DE] text-[#B09E19]"
                  }`} >{rider.status}</p>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="8">
                <div className="w-full flex justify-between items-center bg-white py-3 px-4">
                  <button className="border border-gray-300 rounded-lg p-2 text-sm">
                    Scroll
                  </button>
                  <div className="text-right text-[11.11px]">1902 results</div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </Layout>
    </div>
  );
};

export default AllRidesByDriver;
