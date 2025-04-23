import { Card } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";
import Head from "@assets/Head-Square.png";
import Car from "@assets/carPlaceholder.png";
import { distanceCoveredIcon } from "@assets";
import { MdAccessTime } from "react-icons/md";
import { FaCheckDouble } from "react-icons/fa6";
import { Link, useParams } from "react-router-dom";


export default function DriverProfileCard({ props }) {
  const { driverId } = useParams();
  console.log(props);
  const {
    user_picture,
    full_name,
    vehicle,
    email,
    phone_no,
    state,
    lga,
    online_status,
    total_trips,
    total_income,
  } = props;
  const formatNaira = (amount) => {
    if (amount >= 1000) {
      return `₦${(amount / 1000).toFixed(1)}k`;
    }
    return `₦${amount.toFixed(2)}`;
  };
  return (
    <div className="bg-white rounded-[10px] p-4 font-poppins grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="flex gap-8 col-span-1 md:col-span-2">
        <div className="flex gap-4">
          <div className="relative w-[120px] h-[120px] ">
            {user_picture ? (
              <img
                src={user_picture}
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
              className={`absolute -right-2 bottom-0 z-40 w-[26px] h-[26px] rounded-full ${
                online_status === true ? "bg-[#28A72E]" : "bg-[#F3F3F3]"
              } border-[3px] border-[#F3F3F3]`}
            ></div>
          </div>
          <div className="mt-4">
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
        <div>
          {vehicle && (
            <div className="bg-[#F3F3F3] flex flex-col justify-center items-center w-[113px] h-[72px] rounded-[10px] py-2">
              {vehicle?.car_pic ? (
                <img
                  src={vehicle?.car_pic}
                  height={60}
                  width={60}
                  alt={vehicle?.plate_no}
                />
              ) : (
                <img src={Car} alt="" className="mx-auto" />
              )}
              <p className="text-[9.26px] text-center mt-1">{vehicle?.brand}</p>
              <p className="text-[7px] text-[#B09E19] text-center">
                {vehicle?.seat_cap} seat{vehicle?.seat_cap > 1 ? "s" : ""}
              </p>
            </div>
          )}

          {/* <div className="flex gap-2 mt-4 items-center">
            <img src={distanceCoveredIcon} alt="" />
            <div>
              <p className="text-[11.11px] text-[#343434]">32 km</p>
              <p className="text-[7px] text-[#b1b1b1]">Distance Covered</p>
            </div>
          </div> */}
          {/* <div className="flex gap-2 mt-4 items-center">
            <MdAccessTime
              size={20}
              className="text-[#4f4e4e] bg-[#F8F1BA] rounded-lg"
            />
            <div>
              <p className="text-xs text-[#343434]">28hr 40mins</p>
              <p className="text-[7px] text-[#b1b1b1]">Time active</p>
            </div>
          </div> */}
        </div>
      </div>

      <div className="flex flex-col space-y-2 mx-4">
        <h4 className="text-[11.11px] text-[#B9B9B9]">Rider Performance</h4>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">311</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[...Array(4)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}
            <Star className="h-4 w-4 text-gray-200" />
          </div>
          <span className="text-sm text-gray-500">128</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[...Array(3)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}
            {[...Array(2)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-gray-200" />
            ))}
          </div>
          <span className="text-sm text-gray-500">17</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex">
            {[...Array(2)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}
            {[...Array(3)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-gray-200" />
            ))}
          </div>
          <span className="text-sm text-gray-500">0</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-gray-200" />
            ))}
          </div>
          <span className="text-sm text-gray-500">0</span>
        </div>
      </div>

      <div>
        <div className="bg-[#F3F3F3] w-[172px] h-[72px] rounded-[10px] flex justify-between p-4">
          <div>
            {total_trips && (
              <p className="text-[#343434] font-bold text-[13.33px]">
                {total_trips}
              </p>
            )}
            <p className="text-[#343434] text-[9.26px]">Rides Completed</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
            <FaCheckDouble size={24} className="text-green-600" />
          </div>
        </div>

        <div>
          <p className="text-[#B9B9B9] text-[11.11px] mt-3">Total Earnings</p>
          {/* 
          <div className="flex gap-4 items-center">
            <div className="bg-[#F3F3F3] w-[90px] h-[24px] rounded-[4px] flex justify-between items-center p-2 mt-2">
              <p className="text-[#343434] text-[10px]">Bonuses</p>
            </div>
            <p className="text-[14.33px] text-[#1D1E1D] mt-[10px]">12k</p>
          </div> */}

          <div className="flex gap-4 items-center">
            <div className="bg-[#F8F1BA] w-[183px] h-[24px] rounded-[4px] flex justify-between items-center p-2 mt-2">
              <p className="text-[#343434] text-[10px]">Ride Fares</p>
            </div>
            <p className="text-[14.33px] text-[#695E0F] mt-[10px]">
              {total_income ? formatNaira(total_income) : "0.00"}
            </p>
          </div>
          <p className="text-end text-[13.33px] mt-4 text-[#8C7E14] mr-3">
            <Link to={`/admin/driver-analytics/${driverId}/all-rides`}>
              See all rides
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
