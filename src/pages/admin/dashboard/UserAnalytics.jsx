import React from "react";
import Search from "../../../../assets/search-normal.png";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
// import TopBar from './Topbar';
import { Layout } from "./components";

function UserAnalyticsTable() {
  const users = [
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    {
      name: "Sodiq Adeshile-Cole",
      contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
      location: "Lagos",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Active",
    },
    {
      name: "Amarachie Eze",
      contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
      location: "Oyo",
      regDate: { date: "12/12/2023", time: "02:30 AM" },
      lastLogin: "Today at 02:30 AM",
      totalSessions: 48,
      totalBookings: 34,
      status: "Inactive",
    },
    // Add more user data as needed...
  ];

  return (
    <div className="w-full poppins ">
      <Layout
        pageTitle="User Analytics"
        pageSubtitle="Comprehensive Insights into User Behaviour"
      >
        <table className="min-w-full bg-white rounded-[11px] ">
          <thead>
            <tr className="w-full bg-white text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">List of Users</h2>
                  <div className="flex items-center">
                    <button className="text-yellow-600 mr-4">
                      View Growth & Retention Rate
                    </button>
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
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Location
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Reg Date
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Last Login
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Total Sessions
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Total Bookings
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                User Status
              </th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-[10.26px] font-light">
            {users.map((user, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {user.name}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  <div>{user.contact.email}</div>
                  <div>{user.contact.phone}</div>
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {user.location}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  <div>{user.regDate.date}</div>
                  <div>{user.regDate.time}</div>
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {user.lastLogin}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {user.totalSessions}
                </td>
                <td className="py-2 px-4 text-left whitespace-nowrap">
                  {user.totalBookings}
                </td>
                <td
                  className={`py-2 px-4 text-left ${
                    user.status === "Active" ? "text-green-500" : "text-red-500"
                  } whitespace-nowrap`}
                >
                  {user.status}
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
}

export default UserAnalyticsTable;
