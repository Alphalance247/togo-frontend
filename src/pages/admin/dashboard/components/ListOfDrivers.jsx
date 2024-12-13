import React from "react";
// import Search from "@/assets/search-normal.png";
import Funnel from "@assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const ListOfDrivers = () => {
  const navigate = useNavigate();

  const drivers = [
    {
      id: 0,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Active",
      numberOfSeats: 10,
    },
    {
      id: 1,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
    {
        id: 2,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Car",
      status: "Active",
      numberOfSeats: 4,
    },
    {
      id: 3,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
    {
      id: 4,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Car",
      status: "Active",
      numberOfSeats: 4,
    },
    {
      id: 5,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
    {
      id: 6,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Car",
      status: "Active",
      numberOfSeats: 4,
    },
    {
      id: 7,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
    {
      id: 8,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Car",
      status: "Active",
      numberOfSeats: 4,
    },
    {
      id: 9,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
    {
      id: 10,
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Car",
      status: "Active",
      numberOfSeats: 4,
    },
    {
      id: 11,
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      vehicleType: "Bus",
      status: "Inactive",
      numberOfSeats: 10,
    },
  ];

  return (
    <div>
      <table className="min-w-full bg-white rounded-[11px] ">
        <thead>
          <tr className="w-full bg-white text-gray-600 text-sm leading-normal">
            <th colSpan="8" className="py-3 px-4 text-left">
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-end">
                  <h2 className="text-lg font-semibold">List of drivers</h2>
                  <p className="text-green-400 text-[10px]">128 active</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button className="bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]">
                    Profile
                  </Button>
                  <Button className="bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]">
                    Performance
                  </Button>
                </div>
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
            <th className="py-3 px-4 text-left whitespace-nowrap">Name</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Contact</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Location</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Reg Date</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Vehicle Type
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Number Of Seats
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Last Login
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Total Sessions
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-[10.26px] font-light">
          {drivers.map((driver) => (
            <tr
              key={driver.id}
              className="border-b border-gray-200 hover:bg-gray-100 cursor-pointer"
              onClick={() => navigate(`/admin/driver-analytics/${driver.id}`)}
            >
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.name}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                <div>{driver.contact.email}</div>
                <div>{driver.contact.phone}</div>
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.location}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                <div>{driver.regDate.date}</div>
                <div>{driver.regDate.time}</div>
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.vehicleType}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.numberOfSeats}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.lastLogin}
              </td>
              <td className="py-2 px-4 text-left whitespace-nowrap">
                {driver.totalSessions}
              </td>
              <td
                className={`py-2 px-4 text-left ${
                  driver.status === "Active" ? "text-green-500" : "text-red-500"
                } whitespace-nowrap`}
              >
                {driver.status}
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
    </div>
  );
};

export default ListOfDrivers;
