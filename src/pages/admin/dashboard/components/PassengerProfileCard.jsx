import { formatNaira } from "@/lib/money-formatter";
import Head from "@assets/Head-Square.png";
import { MapPin } from "lucide-react";
import { useState,useEffect } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip,XAxis,YAxis } from "recharts";
const PassengerProfileCard = ({ data = {} }) => {
  const {
    full_name = "",
    profile_pic,
    phone_no = "",
    email = "",
    state = "",
    lga = "",
    total_hours_spent = 0,
    average_rides_per_week = 0,
    total_amount_spent = 0,
    popular_routes = [],
    total_rides_booked = 0,
    total_rides_completed = 0,
    total_rides_cancelled = 0,
    hourly_booking_trends = {},
  } = data;
  const transformData = () => {
    const originalData = Object.entries(hourly_booking_trends || {}).map(
      ([key, value]) => ({
        [key]: value,
      })
    );
    const hourlyData = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      rides: 0,
    }));

    
    originalData.forEach((item) => {
      const hour = Object.keys(item)[0];
      const rides = item[hour];
      const index = parseInt(hour);
      if (hourlyData[index]) {
        hourlyData[index].rides = rides;
      }
    });

    return hourlyData;
  }
   const [chartData, setChartData] = useState([]);

   useEffect(() => {
     setChartData(transformData());
   }, []);
  
 const CustomTooltip = ({ active, payload }) => {
   if (active && payload && payload.length) {
     return (
       <div className="bg-gray-800 text-white p-2 rounded">
         <p className="text-sm">{`${payload[0].value} rides`}</p>
       </div>
     );
   }
   return null;
 };
  return (
      <div className="bg-white rounded-[10px] p-4 font-poppins grid grid-cols-2 md:grid-cols-8 gap-4">
      <div className="flex flex-wrap gap-2 col-span-2 md:col-span-3">
        <div className="flex flex-wrap gap-2">
          <div className="relative w-[120px] h-[120px] ">
            {profile_pic ? (
              <img
                src={profile_pic}
                className="w-full h-full object-fit rounded-[4px]"
                alt={full_name}
              />
            ) : (
              <img
                src={Head}
                width={120}
                height={120}
                className="rounded-[4px]"
                alt=""
              />
            )}

            <div
              className={`absolute -right-2 bottom-0 z-40 w-[26px] h-[26px] rounded-full
                border-[3px] border-white bg-[#f3f3f3] `}
            ></div>
          </div>
          <div className="mt-[6px]">
            {full_name && (
              <p className="text-[13.33px] text-[#1D1E1D]">{full_name}</p>
            )}
            {email && <p className="text-[9.26px] text-[#B9B9B9]">{email}</p>}
            {phone_no && (
              <p className="text-[9.26px] text-[#B9B9B9]">{phone_no}</p>
            )}
            <div className="mt-4 flex gap-1 text-[10px] items-center">
              <MapPin className="h-4 w-4 fill-black stroke-white" />
              {state && (
                <p>
                  {lga}, {state}
                </p>
              )}
            </div>
          </div>
        </div>
        <ul className="flex flex-col gap-3 py-3 px-[14px] justify-center  ">
          <li className="flex gap-3 items-center">
            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5.51001 6.5C4.96001 6.5 4.51001 6.05 4.51001 5.5C4.51001 4.95 4.95001 4.5 5.51001 4.5H5.52001C6.07001 4.5 6.52001 4.95 6.52001 5.5C6.52001 6.05 6.07001 6.5 5.51001 6.5Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M18.51 19.5C17.96 19.5 17.51 19.05 17.51 18.5C17.51 17.95 17.95 17.5 18.51 17.5H18.52C19.07 17.5 19.52 17.95 19.52 18.5C19.52 19.05 19.07 19.5 18.51 19.5Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M5.46997 9.75C3.12997 9.75 1.21997 7.84 1.21997 5.5C1.21997 3.16 3.12997 1.25 5.46997 1.25C7.80997 1.25 9.71997 3.16 9.71997 5.5C9.71997 7.84 7.81997 9.75 5.46997 9.75ZM5.46997 2.75C3.94997 2.75 2.71997 3.98 2.71997 5.5C2.71997 7.02 3.94997 8.25 5.46997 8.25C6.98997 8.25 8.21997 7.02 8.21997 5.5C8.21997 3.98 6.98997 2.75 5.46997 2.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M19.97 22.75H16.97C15.45 22.75 14.22 21.52 14.22 20V17C14.22 15.48 15.45 14.25 16.97 14.25H19.97C21.49 14.25 22.72 15.48 22.72 17V20C22.72 21.52 21.49 22.75 19.97 22.75ZM16.97 15.75C16.28 15.75 15.72 16.31 15.72 17V20C15.72 20.69 16.28 21.25 16.97 21.25H19.97C20.66 21.25 21.22 20.69 21.22 20V17C21.22 16.31 20.66 15.75 19.97 15.75H16.97Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M11.9999 19.75H9.31994C8.15994 19.75 7.14994 19.05 6.74994 17.97C6.33994 16.89 6.63994 15.7 7.50994 14.93L15.4999 7.94C15.9799 7.52 15.9899 6.95 15.8499 6.56C15.6999 6.17 15.3199 5.75 14.6799 5.75H11.9999C11.5899 5.75 11.2499 5.41 11.2499 5C11.2499 4.59 11.5899 4.25 11.9999 4.25H14.6799C15.8399 4.25 16.8499 4.95 17.2499 6.03C17.6599 7.11 17.3599 8.3 16.4899 9.07L8.49994 16.06C8.01994 16.48 8.00994 17.05 8.14994 17.44C8.29994 17.83 8.67994 18.25 9.31994 18.25H11.9999C12.4099 18.25 12.7499 18.59 12.7499 19C12.7499 19.41 12.4099 19.75 11.9999 19.75Z"
                  fill="#B1B1B1"
                />
              </svg>
            </i>
            <div className="flex items-start flex-col">
              <p className="text-[#343434] text-[11.11px] font-normal !leading-[16px] "></p>
              <p className="text-[#b1b1b1] text-[6.43px] !leading-[8px] ">
                Distance traveled
              </p>
            </div>
          </li>
          <li className="flex gap-3 items-center">
            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 22.75C6.76 22.75 2.5 18.49 2.5 13.25C2.5 8.01 6.76 3.75 12 3.75C17.24 3.75 21.5 8.01 21.5 13.25C21.5 18.49 17.24 22.75 12 22.75ZM12 5.25C7.59 5.25 4 8.84 4 13.25C4 17.66 7.59 21.25 12 21.25C16.41 21.25 20 17.66 20 13.25C20 8.84 16.41 5.25 12 5.25Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M12 13.75C11.59 13.75 11.25 13.41 11.25 13V8C11.25 7.59 11.59 7.25 12 7.25C12.41 7.25 12.75 7.59 12.75 8V13C12.75 13.41 12.41 13.75 12 13.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M15 2.75H9C8.59 2.75 8.25 2.41 8.25 2C8.25 1.59 8.59 1.25 9 1.25H15C15.41 1.25 15.75 1.59 15.75 2C15.75 2.41 15.41 2.75 15 2.75Z"
                  fill="#B1B1B1"
                />
              </svg>
            </i>
            <div className="flex items-start flex-col">
              <p className="text-[#343434] text-[11.11px] font-normal !leading-[16px] ">
                {total_hours_spent}
              </p>
              <p className="text-[#b1b1b1] text-[6.43px] !leading-[8px] ">
                Transport time
              </p>
            </div>
          </li>
          <li className="flex gap-3 items-center">
            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8 5.75C7.59 5.75 7.25 5.41 7.25 5V2C7.25 1.59 7.59 1.25 8 1.25C8.41 1.25 8.75 1.59 8.75 2V5C8.75 5.41 8.41 5.75 8 5.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M16 5.75C15.59 5.75 15.25 5.41 15.25 5V2C15.25 1.59 15.59 1.25 16 1.25C16.41 1.25 16.75 1.59 16.75 2V5C16.75 5.41 16.41 5.75 16 5.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M8.5 14.5002C8.24 14.5002 7.98 14.3902 7.79 14.2102C7.61 14.0202 7.5 13.7702 7.5 13.5002C7.5 13.3702 7.53 13.2402 7.58 13.1202C7.63 13.0002 7.7 12.8902 7.79 12.7902C8.16 12.4202 8.83 12.4202 9.21 12.7902C9.39 12.9802 9.5 13.2402 9.5 13.5002C9.5 13.5602 9.49 13.6302 9.48 13.7002C9.47 13.7602 9.45 13.8202 9.42 13.8802C9.4 13.9402 9.37 14.0002 9.33 14.0602C9.29 14.1102 9.25 14.1602 9.21 14.2102C9.02 14.3902 8.76 14.5002 8.5 14.5002Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M12 14.4998C11.87 14.4998 11.74 14.4698 11.62 14.4198C11.49 14.3698 11.39 14.2998 11.29 14.2098C11.11 14.0198 11 13.7698 11 13.4998C11 13.3698 11.03 13.2398 11.08 13.1198C11.13 12.9998 11.2 12.8898 11.29 12.7898C11.39 12.6998 11.49 12.6298 11.62 12.5798C11.99 12.4298 12.43 12.5098 12.71 12.7898C12.89 12.9798 13 13.2398 13 13.4998C13 13.5598 12.99 13.6298 12.98 13.6998C12.97 13.7598 12.95 13.8198 12.92 13.8798C12.9 13.9398 12.87 13.9998 12.83 14.0598C12.8 14.1098 12.75 14.1598 12.71 14.2098C12.52 14.3898 12.26 14.4998 12 14.4998Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M8.5 17.9998C8.37 17.9998 8.24 17.9698 8.12 17.9198C7.99 17.8698 7.88 17.7998 7.79 17.7098C7.7 17.6198 7.63 17.5098 7.58 17.3798C7.53 17.2598 7.5 17.1298 7.5 16.9998C7.5 16.8698 7.53 16.7398 7.58 16.6198C7.63 16.4898 7.7 16.3798 7.79 16.2898C7.88 16.1998 7.99 16.1298 8.12 16.0798C8.36 15.9798 8.64 15.9698 8.88 16.0798C9.01 16.1298 9.12 16.1998 9.21 16.2898C9.3 16.3798 9.37 16.4898 9.42 16.6198C9.47 16.7398 9.5 16.8698 9.5 16.9998C9.5 17.1298 9.47 17.2598 9.42 17.3798C9.37 17.5098 9.3 17.6198 9.21 17.7098C9.12 17.7998 9.01 17.8698 8.88 17.9198C8.76 17.9698 8.63 17.9998 8.5 17.9998Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M20.5 9.83984H3.5C3.09 9.83984 2.75 9.49984 2.75 9.08984C2.75 8.67984 3.09 8.33984 3.5 8.33984H20.5C20.91 8.33984 21.25 8.67984 21.25 9.08984C21.25 9.49984 20.91 9.83984 20.5 9.83984Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M18 23.75C16.83 23.75 15.72 23.33 14.87 22.56C14.51 22.26 14.19 21.88 13.93 21.44C13.49 20.72 13.25 19.87 13.25 19C13.25 16.38 15.38 14.25 18 14.25C19.36 14.25 20.66 14.84 21.56 15.86C22.33 16.74 22.75 17.85 22.75 19C22.75 19.87 22.51 20.72 22.06 21.45C21.22 22.87 19.66 23.75 18 23.75ZM18 15.75C16.21 15.75 14.75 17.21 14.75 19C14.75 19.59 14.91 20.17 15.22 20.67C15.39 20.97 15.61 21.22 15.85 21.43C16.45 21.97 17.2 22.25 18 22.25C19.15 22.25 20.19 21.66 20.78 20.68C21.09 20.17 21.25 19.6 21.25 19C21.25 18.22 20.96 17.46 20.44 16.85C19.82 16.15 18.93 15.75 18 15.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M17.4299 20.74C17.2399 20.74 17.0499 20.67 16.8999 20.52L15.9099 19.53C15.6199 19.24 15.6199 18.7601 15.9099 18.4701C16.1999 18.1801 16.6799 18.1801 16.9699 18.4701L17.4499 18.9501L19.0499 17.4701C19.3499 17.1901 19.8299 17.2101 20.1099 17.5101C20.3899 17.8101 20.3699 18.2901 20.0699 18.5701L17.9399 20.5401C17.7899 20.6701 17.6099 20.74 17.4299 20.74Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M15.37 22.75H8C4.35 22.75 2.25 20.65 2.25 17V8.5C2.25 4.85 4.35 2.75 8 2.75H16C19.65 2.75 21.75 4.85 21.75 8.5V16.36C21.75 16.67 21.56 16.95 21.26 17.06C20.97 17.17 20.64 17.09 20.43 16.85C19.81 16.15 18.92 15.75 17.99 15.75C16.2 15.75 14.74 17.21 14.74 19C14.74 19.59 14.9 20.17 15.21 20.67C15.38 20.97 15.6 21.22 15.84 21.43C16.08 21.63 16.17 21.96 16.06 22.26C15.97 22.55 15.69 22.75 15.37 22.75ZM8 4.25C5.14 4.25 3.75 5.64 3.75 8.5V17C3.75 19.86 5.14 21.25 8 21.25H13.82C13.45 20.57 13.25 19.8 13.25 19C13.25 16.38 15.38 14.25 18 14.25C18.79 14.25 19.57 14.45 20.25 14.82V8.5C20.25 5.64 18.86 4.25 16 4.25H8Z"
                  fill="#B1B1B1"
                />
              </svg>
            </i>
            <div className="flex items-start flex-col">
              <p className="text-[#343434] text-[11.11px] font-normal !leading-[16px] ">
                {average_rides_per_week}
              </p>
              <p className="text-[#b1b1b1] text-[6.43px] !leading-[8px] ">
                Average rides per week
              </p>
            </div>
          </li>
          <li className="flex gap-3 items-center">
            <i>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M13.05 16.2502H11.17C9.84001 16.2502 8.75 15.1302 8.75 13.7502C8.75 13.3402 9.09 13.0002 9.5 13.0002C9.91 13.0002 10.25 13.3402 10.25 13.7502C10.25 14.3002 10.66 14.7502 11.17 14.7502H13.05C13.44 14.7502 13.75 14.4002 13.75 13.9702C13.75 13.4302 13.6 13.3502 13.26 13.2302L10.25 12.1802C9.61 11.9502 8.75 11.4902 8.75 10.0202C8.75 8.77023 9.74001 7.74023 10.95 7.74023H12.83C14.16 7.74023 15.25 8.86023 15.25 10.2402C15.25 10.6502 14.91 10.9902 14.5 10.9902C14.09 10.9902 13.75 10.6502 13.75 10.2402C13.75 9.69023 13.34 9.24023 12.83 9.24023H10.95C10.56 9.24023 10.25 9.59023 10.25 10.0202C10.25 10.5602 10.4 10.6402 10.74 10.7602L13.75 11.8102C14.39 12.0402 15.25 12.5002 15.25 13.9702C15.25 15.2302 14.26 16.2502 13.05 16.2502Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M12 17.25C11.59 17.25 11.25 16.91 11.25 16.5V7.5C11.25 7.09 11.59 6.75 12 6.75C12.41 6.75 12.75 7.09 12.75 7.5V16.5C12.75 16.91 12.41 17.25 12 17.25Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C12.41 1.25 12.75 1.59 12.75 2C12.75 2.41 12.41 2.75 12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 11.59 21.59 11.25 22 11.25C22.41 11.25 22.75 11.59 22.75 12C22.75 17.93 17.93 22.75 12 22.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M22 6.75C21.59 6.75 21.25 6.41 21.25 6V2.75H18C17.59 2.75 17.25 2.41 17.25 2C17.25 1.59 17.59 1.25 18 1.25H22C22.41 1.25 22.75 1.59 22.75 2V6C22.75 6.41 22.41 6.75 22 6.75Z"
                  fill="#B1B1B1"
                />
                <path
                  d="M16.9999 7.74994C16.8099 7.74994 16.6199 7.67994 16.4699 7.52994C16.1799 7.23994 16.1799 6.75994 16.4699 6.46994L21.4699 1.46994C21.7599 1.17994 22.2399 1.17994 22.5299 1.46994C22.8199 1.75994 22.8199 2.23994 22.5299 2.52994L17.5299 7.52994C17.3799 7.67994 17.1899 7.74994 16.9999 7.74994Z"
                  fill="#B1B1B1"
                />
              </svg>
            </i>
            <div className="flex items-start flex-col">
              <p className="text-[#343434] text-[11.11px] font-normal !leading-[16px] ">
                {formatNaira(total_amount_spent)}
              </p>
              <p className="text-[#b1b1b1] text-[6.43px] !leading-[8px] ">
                Amount spent
              </p>
            </div>
          </li>
        </ul>
      </div>
      <ul className="flex flex-col  col-span-2 gap-1">
        <li className="flex justify-between px-3 py-1 gap-4 items-center rounded-[2px] bg-[#f3f3f3] text-[#343434] !leading-[8px] font-normal text-[6.43px]  ">
          <span className="w-[120px]">Popular Routes</span>
          <span>Frequency</span>
        </li>
        {popular_routes?.map((route, index) => (
          <li className="flex px-3 gap-4 py-1 items-center " key={index}>
            <div className="flex flex-col gap-0.5 items-start justify-center w-[120px]">
              <p className="w-full text-ellipsis !leading-[8px] text-[7px] text-[#343434]">
                {route?.route_from}
              </p>
              <span className="text-[#b1b1b1] text-[7px] font-normal !leading-[8px] ">
                to
              </span>
              <p className="w-full text-ellipsis !leading-[8px] text-[7px] text-[#343434]">
                {route?.route_to}
              </p>
            </div>
            <p className="text-[11.11px] font-normal !leading-4 ">
              {route?.count}
            </p>
          </li>
        ))}
      </ul>
      <div className="col col-span-2 ">
        {hourly_booking_trends && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              maxBarSize={50}
              margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
            >
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: "#B1B1B1" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 7, fill: "#695E0F)" }}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Bar dataKey="rides" fill="#D3BD1E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      <ul className="flex flex-col col-span-1 items-start gap-4 justify-center ">
        <li className="bg-[#343434] rounded-[6px] justify-between flex px-2 py-1 w-[92px] h-8 items-center ">
          <div className="flex flex-col items-start text-white ">
            <p className="font-bold text-[10px] !leading-4 ">
              {total_rides_booked}
            </p>
            <span className="text-[7px] !leading-[8px] font-normal ">
              Rides booked
            </span>
          </div>
          <div className="w-[14px] h-[14px] p-[3px] flex justify-center items-center bg-white rounded ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
            >
              <path
                d="M6.66646 3.91669H1.33312C1.25646 3.91669 1.18646 3.88336 1.13979 3.82336C1.09312 3.76669 1.07312 3.68669 1.08979 3.61336L1.46646 1.81336C1.58979 1.23003 1.83979 0.693359 2.82979 0.693359H5.17312C6.16312 0.693359 6.41312 1.23336 6.53646 1.81336L6.91312 3.61669C6.92979 3.69003 6.90979 3.76669 6.86312 3.82669C6.81312 3.88336 6.74312 3.91669 6.66646 3.91669ZM1.63979 3.41669H6.35646L6.04312 1.91669C5.94979 1.48003 5.83979 1.19336 5.16979 1.19336H2.82979C2.15979 1.19336 2.04979 1.48003 1.95646 1.91669L1.63979 3.41669Z"
                fill="#D3BD1E"
              />
              <path
                d="M6.6532 7.58317H6.02653C5.48653 7.58317 5.3832 7.27317 5.31653 7.06984L5.24987 6.86984C5.1632 6.6165 5.1532 6.58317 4.8532 6.58317H3.14653C2.84653 6.58317 2.82653 6.63984 2.74987 6.86984L2.6832 7.06984C2.6132 7.2765 2.5132 7.58317 1.9732 7.58317H1.34653C1.0832 7.58317 0.829866 7.47317 0.653199 7.27984C0.479866 7.08984 0.396533 6.8365 0.419866 6.58317L0.606533 4.55317C0.656533 4.00317 0.803199 3.4165 1.8732 3.4165H6.12653C7.19653 3.4165 7.33987 4.00317 7.3932 4.55317L7.57987 6.58317C7.6032 6.8365 7.51987 7.08984 7.34653 7.27984C7.16987 7.47317 6.91653 7.58317 6.6532 7.58317ZM3.14653 6.08317H4.8532C5.45987 6.08317 5.6032 6.35317 5.7232 6.7065L5.7932 6.91317C5.84987 7.08317 5.84987 7.0865 6.02987 7.0865H6.65653C6.77987 7.0865 6.89653 7.0365 6.97987 6.9465C7.05987 6.85984 7.09653 6.74984 7.08653 6.63317L6.89987 4.60317C6.85653 4.15317 6.8032 3.91984 6.1332 3.91984H1.8732C1.19987 3.91984 1.14653 4.15317 1.10653 4.60317L0.919866 6.63317C0.909866 6.74984 0.946532 6.85984 1.02653 6.9465C1.10653 7.0365 1.22653 7.0865 1.34987 7.0865H1.97653C2.15653 7.0865 2.15653 7.08317 2.2132 6.9165L2.27987 6.71317C2.3632 6.4465 2.48653 6.08317 3.14653 6.08317Z"
                fill="#D3BD1E"
              />
              <path
                d="M1.33309 2.9165H0.999756C0.863089 2.9165 0.749756 2.80317 0.749756 2.6665C0.749756 2.52984 0.863089 2.4165 0.999756 2.4165H1.33309C1.46976 2.4165 1.58309 2.52984 1.58309 2.6665C1.58309 2.80317 1.46976 2.9165 1.33309 2.9165Z"
                fill="#D3BD1E"
              />
              <path
                d="M6.99984 2.9165H6.6665C6.52984 2.9165 6.4165 2.80317 6.4165 2.6665C6.4165 2.52984 6.52984 2.4165 6.6665 2.4165H6.99984C7.1365 2.4165 7.24984 2.52984 7.24984 2.6665C7.24984 2.80317 7.1365 2.9165 6.99984 2.9165Z"
                fill="#D3BD1E"
              />
              <path
                d="M3.99976 1.91667C3.86309 1.91667 3.74976 1.80333 3.74976 1.66667V1C3.74976 0.863333 3.86309 0.75 3.99976 0.75C4.13642 0.75 4.24976 0.863333 4.24976 1V1.66667C4.24976 1.80333 4.13642 1.91667 3.99976 1.91667Z"
                fill="#D3BD1E"
              />
              <path
                d="M4.49976 1.9165H3.49976C3.36309 1.9165 3.24976 1.80317 3.24976 1.6665C3.24976 1.52984 3.36309 1.4165 3.49976 1.4165H4.49976C4.63642 1.4165 4.74976 1.52984 4.74976 1.6665C4.74976 1.80317 4.63642 1.9165 4.49976 1.9165Z"
                fill="#D3BD1E"
              />
              <path
                d="M2.99976 5.25H1.99976C1.86309 5.25 1.74976 5.13667 1.74976 5C1.74976 4.86333 1.86309 4.75 1.99976 4.75H2.99976C3.13642 4.75 3.24976 4.86333 3.24976 5C3.24976 5.13667 3.13642 5.25 2.99976 5.25Z"
                fill="#D3BD1E"
              />
              <path
                d="M5.99976 5.25H4.99976C4.86309 5.25 4.74976 5.13667 4.74976 5C4.74976 4.86333 4.86309 4.75 4.99976 4.75H5.99976C6.13642 4.75 6.24976 4.86333 6.24976 5C6.24976 5.13667 6.13642 5.25 5.99976 5.25Z"
                fill="#D3BD1E"
              />
            </svg>
          </div>
        </li>
        <li className="bg-[#343434] rounded-[6px] justify-between flex px-2 py-1 w-[92px] h-8 items-center  ">
          <div className="flex flex-col items-start text-white ">
            <p className="font-bold text-[10px] !leading-4 ">
              {total_rides_completed}
            </p>
            <span className="text-[7px] !leading-[8px] font-normal ">
              Rides Completed
            </span>
          </div>
          <div className="w-[14px] h-[14px] p-[3px] flex justify-center items-center bg-white rounded ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.46627 2.17377C6.52626 2.23378 6.55996 2.31516 6.55996 2.40002C6.55996 2.48487 6.52626 2.56625 6.46627 2.62626L3.4262 5.66633C3.36619 5.72632 3.28481 5.76002 3.19995 5.76002C3.1151 5.76002 3.03372 5.72632 2.97371 5.66633L1.53368 4.2263C1.47539 4.16594 1.44313 4.08511 1.44386 4.0012C1.44459 3.9173 1.47824 3.83704 1.53758 3.77771C1.59691 3.71837 1.67717 3.68472 1.76107 3.68399C1.84498 3.68326 1.92581 3.71552 1.98617 3.77381L3.19995 4.98759L6.01378 2.17377C6.07379 2.11378 6.15517 2.08008 6.24002 2.08008C6.32488 2.08008 6.40626 2.11378 6.46627 2.17377Z"
                fill="#28A72E"
              />
            </svg>
          </div>
        </li>
        <li className="bg-[#343434] rounded-[6px] justify-between flex px-2 py-1 w-[92px] h-8 items-center  ">
          <div className="flex flex-col items-start text-white ">
            <p className="font-bold text-[10px] !leading-4 ">
              {total_rides_cancelled}
            </p>
            <span className="text-[7px] !leading-[8px] font-normal ">
              Rides Cancelled
            </span>
          </div>
          <div className="w-[14px] h-[14px] p-[3px] flex justify-center items-center bg-white rounded ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
            >
              <path
                d="M5.59093 2.76241L2.76251 5.59084C2.66587 5.68748 2.50559 5.68748 2.40895 5.59084C2.31232 5.4942 2.31232 5.33392 2.40895 5.23729L5.23738 2.40886C5.33402 2.31222 5.4943 2.31222 5.59093 2.40886C5.68757 2.5055 5.68757 2.66577 5.59093 2.76241Z"
                fill="#C30F0F"
              />
              <path
                d="M5.59093 5.59114C5.4943 5.68778 5.33402 5.68778 5.23738 5.59114L2.40895 2.76271C2.31232 2.66608 2.31232 2.5058 2.40895 2.40916C2.50559 2.31252 2.66587 2.31252 2.76251 2.40916L5.59093 5.23759C5.68757 5.33423 5.68757 5.4945 5.59093 5.59114Z"
                fill="#C30F0F"
              />
            </svg>
          </div>
        </li>
      </ul>
    </div>
  );
};
export default PassengerProfileCard;
