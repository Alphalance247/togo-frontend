import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { checkMarkIconGold } from "@assets";
import { PiSteeringWheelFill } from "react-icons/pi";
import Head from "@assets/Ellipse2.png";
import DatePickerWithRange from "./DatePickerWithRange";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getDriversLeaderboardList } from "@/services/admin";
import LoadingTableRows from "./LoadingTableRows";
import { formatNaira } from "@/lib/money-formatter";

const DriverEarningsCard = () => {
  const sampleData = [
    {
      earningsPercentage: 18,
    },
    {
      earningsPercentage: 10,
    },
    {
      earningsPercentage: 45,
    },
    {
      earningsPercentage: 38,
    },
    {
      earningsPercentage: 55,
    },
    {
      earningsPercentage: 50,
    },
  ];
  const [modal, setModal] = useState(false);
  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <p>Earnings Analysis</p>
        <div className="">
          <DatePickerWithRange className={"opacity-50 px-0"} />
        </div>
      </div>
      <div className="mt-8 flex w-full flex-col md:flex-row">
        <div className="w-full md:w-[75%] driver-analytics-chart">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sampleData} maxLineSize={16}>
              <XAxis
                dataKey={"day"}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#1D1E1D" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#695E0F", textAnchor: "end" }}
                domain={[0, 100]}
              />
              <Tooltip content={CustomTooltip} />
              <Legend content={CustomLegend} />
              <Line
                dataKey="earningsPercentage"
                stroke="#D3BD1E"
                radius={4}
                type={"monotone"}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap md:flex-col gap-4 w-full md:w-[25%] relative mt-4 md:mt-0">
          <div className="md:absolute md:right-0  h-[80px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]">
            <div>
              <p>Top 5 Performers</p>
              <p className="text-[6.5px] mt-3">
                Drivers earning within 20-30k per week
              </p>
            </div>

            <div className="flex gap-1 ">
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
            </div>
          </div>

          <div className="md:absolute md:right-0 top-24  h-[90px] flex flex-col justify-between bg-[#F3F3F3] outline-none rounded-lg p-2 text-[#343434] font-normal text-[10px] w-[145px]">
            <div>
              <p>Low Earners</p>
              <p className="text-[6.5px] mt-1">
                Drivers with significant drops or earning below the earnings
                threshold (2k per week)
              </p>
            </div>

            <div className="flex gap-1 ">
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
              <img src={Head} alt="" className="w-4 h-4" />
            </div>
          </div>
          <button
            onClick={() => setModal(true)}
            className="text-[9.26px] text-[#8C7E14] md:absolute md:bottom-2 "
          >
            View Leaderboard
          </button>
        </div>
      </div>
      {modal && (
        <LeaderboardModal
          onClose={() => setModal(false)}
          openModal={() => setModal(true)}
        />
      )}
    </div>
  );
};

export default DriverEarningsCard;

const CustomTooltip = ({ payload, active }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-white border rounded-lg shadow-md custom-tooltip">
        <p>{`Earnings (%): ${payload[0].payload.earningsPercentage}%`}</p>
      </div>
    );
  }
  return null;
};

const Backdrop = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black opacity-50 z-50"
      onClick={onClose}
      style={{ zIndex: 50 }}
    ></div>
  );
};
const LeaderboardModal = ({ onClose, openModal }) => {
  const { token } = useSelector((state) => state.user);
  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["leaderboardData"],
    queryFn: () => getDriversLeaderboardList(token),
  });
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <Backdrop onClose={onClose} />
      <div className="bg-white rounded-[10px] py-8 shadow-lg z-50 w-[92vw] max-w-[95vw] md:w-auto md:max-w-none md:min-w-[600px] h-fit overflow-auto">
        <div className="flex justify-between w-full px-6">
          <h2 className="text-base text-[#0d0d0d] ">Leaderboard</h2>
          <button type="button" onClick={onClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M16.773 8.28724L8.28777 16.7725C7.99785 17.0624 7.51702 17.0624 7.22711 16.7725C6.93719 16.4826 6.93719 16.0018 7.22711 15.7119L15.7124 7.22658C16.0023 6.93666 16.4831 6.93666 16.773 7.22658C17.063 7.51649 17.063 7.99732 16.773 8.28724Z"
                fill="#343434"
              />
              <path
                d="M16.773 16.7734C16.4831 17.0633 16.0023 17.0633 15.7124 16.7734L7.22711 8.28814C6.93719 7.99823 6.93719 7.5174 7.22711 7.22748C7.51702 6.93757 7.99785 6.93757 8.28777 7.22748L16.773 15.7128C17.063 16.0027 17.063 16.4835 16.773 16.7734Z"
                fill="#343434"
              />
            </svg>
          </button>
        </div>
        <table className="min-w-full bg-white  mt-8  rounded-lg">
          <thead>
            <tr className="w-full text-[#b9b9b9] capitalize text-[11.11px] leading-normal border-b border-[#E2E2E2]">
              <th className="py-2 text-left pl-6 ">Place</th>
              <th className="py-2 text-left ">Driver</th>
              <th className="py-2 text-left ">Amount Earned</th>
              <th className="py-2 text-left ">Location</th>
            </tr>
          </thead>
          {isLoading && (
            <tbody>
              <LoadingTableRows />
            </tbody>
          )}
          {!isLoading && (
            <tbody>
              {data?.data?.drivers.map((driver, index) => (
                <tr
                  key={driver.id}
                  className="text-[11.11px] px-6 text-[#1D1E1D] border-b border-[#E2E2E2] "
                >
                  <td className="py-2 pl-6 text-left ">
                    <div className="flex items-center gap-1">
                      {Math.floor(data?.data?.drivers.length / 2) > index ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M12.4532 9.32048L10.3132 7.18048L9.00655 5.86715C8.45322 5.31382 7.55322 5.31382 6.99988 5.86715L3.54655 9.32048C3.09322 9.77381 3.41988 10.5471 4.05322 10.5471H7.79322H11.9466C12.5866 10.5471 12.9066 9.77381 12.4532 9.32048Z"
                            fill="#28A72E"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M11.9465 5.45312H7.79316H4.05317C3.41317 5.45312 3.09317 6.22646 3.5465 6.67979L6.99983 10.1331C7.55317 10.6865 8.45317 10.6865 9.0065 10.1331L10.3198 8.81979L12.4598 6.67979C12.9065 6.22646 12.5865 5.45312 11.9465 5.45312Z"
                            fill="#C30F0F"
                          />
                        </svg>
                      )}
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-2 text-left">
                    <div className="flex items-center gap-2">
                      <img
                        src={driver?.user_picture}
                        alt={driver?.first_name + " " + driver?.last_name}
                        className="w-6 h-6 rounded-full"
                      />
                      <Link to={`/admin/drivers/${driver.id}`} className="">
                        {driver?.first_name} {driver?.last_name}
                      </Link>
                    </div>
                  </td>
                  <td className="py-2 text-left">
                    {formatNaira(driver?.total_income)}
                  </td>
                  <td className="py-2 text-left">
                    {driver?.lga}
                    {driver?.lga ? "," : ""} {driver?.state}
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
        {/* Add your leaderboard content here */}
      </div>
    </div>
  );
};

const CustomLegend = ({ payload }) => {
  //   const legendLabels = {
  //     demand: "Demand",
  //     availableDrivers: "Available Drivers",
  //   };
  return (
    <div className="flex justify-center  ">
      <ul className="flex space-x-4 justify-between">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ backgroundColor: entry.color, opacity: 0.2 }}
            ></span>

            <span className="text-[10px]">
              20th January 2024 to 10th December 2024
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
