import EmptyPage from "../common/EmptyPage";
import NavigateBack from "./NavigateBack";
const Trips = () => {
  return (
    <div className="w-[90%] max-w-[390px] mx-auto mt-4">
      <div className=" w-full ml-4">
        <NavigateBack
          currentRoute="Trips"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>
      <div className="ml-4">
        <EmptyPage text={"Not availble. Coming soon."} />
      </div>
    </div>
  );
};

export default Trips;

// /* eslint-disable react/prop-types */
// import NavigateBack from "./NavigateBack";
// import calendarIcon from "../../../assets/calendarOutlineIcon.png";
// import clockIcon from "../../../assets/clockOutlineIcon.png";
// import passengers from "../../../assets/profile-2user.png";
// import { useState } from "react";

// import fromHereToThere from "../../../assets/from-here-to-there.png";
// import profilePic1 from "../../../assets/message-profile-pic-1.png";
// import profilePic2 from "../../../assets/message-profile-pic-2.png";
// import profilePic3 from "../../../assets/message-profile-pic-3.png";
// import profilePic4 from "../../../assets/message-profile-pic-4.png";
// import cash from "../../../assets/rider-money.png";
// import discountIcon from "../../../assets/rider-discount-circle.png";
// import commisionIcon from "../../../assets/rider-money-send.png";

// const TripHistory = ({
//   updateShowStatus /*currentStatus, updateCurrentStatus*/,
// }) => {
//   return (
//     <div
//       onClick={() => updateShowStatus(false)}
//       className="fixed z-50 top-0 bottom-0 right-0 left-0 flex justify-center items-end bg-black bg-opacity-50"
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="w-[90%] max-w-[390px] z-[100] h-[90%] p-3 rounded-[30px] bg-white"
//       >
//         <p className="text-center poppins leading-6 font-semibold text-[#121212] mt-3">
//           Trip History
//         </p>
//         <div className="mt-[33px] h-[360px] p-3 flex flex-col gap-6 ">
//           <div className="flex w-full h-4 justify-between ">
//             <div className="flex w-[137px] h-4 items-center gap-2">
//               <img className="w-4 h-4" src={calendarIcon} alt="" />
//               <p className="poppins text-[10px] leading-4 text-[#949494]">
//                 Thurs. 9th July, 2023
//               </p>
//             </div>
//             <div className="flex  h-4 items-center gap-2">
//               <img src={clockIcon} alt="" />
//               <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                 2hr : 30mins
//               </p>
//             </div>
//           </div>

//           <div className="w-[137px] h-[72px] flex gap-4 ">
//             <img className="w-2 h-[56px] py-1" src={fromHereToThere} alt="" />
//             <div className="w-[113px] h-[72px] flex flex-col gap-2 ">
//               <div className="flex flex-col">
//                 <p className="poppins text-[11.11px] leading-4 text-[#1D1E1D] ">
//                   Gwagalada
//                 </p>
//                 <p className="poppins text-[9.26px] leading-4 text-[#949494] ">
//                   8:20 am
//                 </p>
//               </div>
//               <div className="flex flex-col">
//                 <p className="poppins text-[11.11px] leading-3 text-[#1D1E1D] ">
//                   Minna City
//                 </p>
//                 <p className="poppins text-[9.26px] leading-4 text-[#949494] ">
//                   9:20 am
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="w-full h-10 flex items-center justify-between">
//             <div className="w-[112px] flex h-10">
//               <img src={profilePic1} alt="" />
//               <img className="-ml-4" src={profilePic2} alt="" />
//               <img className="-ml-4" src={profilePic3} alt="" />
//               <img className="-ml-4" src={profilePic4} alt="" />
//             </div>
//             <p className="poppins leading-4 text-[12.26px] text-[#1D1E1D] ">
//               4 passengers
//             </p>
//           </div>

//           <div className="w-full h-[160px] flex flex-col gap-2">
//             <p className="poppins text-[11.11px] text-[#1D1E1D] leading-4">
//               Payment Method
//             </p>
//             <div className="w-full h-[136px] rounded-[10px] bg-[#f3f3f3] py-2 px-4 flex flex-col gap-2 ">
//               <div className="w-full h-6 flex justify-between ">
//                 <div className="w-[59px] h-4 flex gap-2">
//                   <img src={cash} alt="" />
//                   <p className="poppins text-[11.11px] leading-4 text-[#949494]">
//                     Cash
//                   </p>
//                 </div>

//                 <p className="poppins text-[13px] text-[#121212] self-start">
//                   5,500
//                 </p>
//               </div>

//               <div className="w-full h-6 flex justify-between ">
//                 <div className="w-[59px] h-4 flex gap-2">
//                   <img src={discountIcon} alt="" />
//                   <p className="poppins text-[11.11px] leading-4 text-[#949494]">
//                     Discount
//                   </p>
//                 </div>

//                 <p className="poppins text-[13px] text-[#121212] self-start">
//                   -
//                 </p>
//               </div>

//               <div className="w-full h-6 flex justify-between ">
//                 <div className="w-[59px] h-4 flex gap-2">
//                   <img src={commisionIcon} alt="" />
//                   <p className="poppins text-[11.11px] leading-4 text-[#949494]">
//                     Discount
//                   </p>
//                 </div>

//                 <p className="poppins text-[13px] text-[#121212] self-start">
//                   500
//                 </p>
//               </div>

//               <div className="w-full h-6 flex justify-between ">
//                 <p className="poppins text-[13.11px] ml-1 leading-4 text-[#949494] self-center">
//                   Total
//                 </p>
//                 <p className="poppins font-bold text-[#121212] self-center">
//                   N 5,500
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className=" flex items-center justify-center">
//             <div className=" w-full h-12 px-6 py-3 mb-4 bg-stone-900 rounded-[10px] justify-center items-">
//               <button className="w-[100%] text-white flex justify-center items-center text-base font-medium font-['Poppins'] leading-normal">
//                 Download
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Trips = () => {
//   const [showStatus, setShowStatus] = useState(false);
//   const updateShowStatus = (value) => {
//     setShowStatus(value);
//   };
//   return (
//     <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
//       <div className=" w-full ">
//         <NavigateBack
//           currentRoute="Trips"
//           previousRoute={"settings"}
//           currentRouteWidth=""
//         />
//       </div>

//       <div className="w-full flex flex-col gap-2">
//         <div
//           onClick={() => setShowStatus(true)}
//           className="bg-[#F3F3F3] w-full h-[96px] rounded-[20px] p-4 relative"
//         >
//           <div className="w-full h-16 flex justify-between">
//             <div className="w-[172px] h-16 flex flex-col justify-between ">
//               <p className="poppins leading-4 font-semibold text-[11.11px] text-[#1d1e1d]">
//                 Gwagalada to Minna
//               </p>
//               <div className="flex flex-col gap-2 h-10">
//                 <div className="flex gap-3">
//                   <img src={calendarIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     Thurs. 9th July, 2023
//                   </p>
//                 </div>
//                 <div className="flex gap-3">
//                   <img src={clockIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     2hr : 30mins
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col justify-between h-[57px] items-end">
//               <p className="poppins font-bold text-[11.11px] leading-4 text-[#121212] ">
//                 ₦5,500
//               </p>
//               <div className="flex gap-2">
//                 <img
//                   className="h-3 w-3 xxsm:h-[10px] xxsm:w-[10px]"
//                   src={passengers}
//                   alt=""
//                 />
//                 <p className="w-fit text-[9.26px] xxsm:text-[8px] poppins text-[#949494]">
//                   4 passengers
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           onClick={() => setShowStatus(true)}
//           className="bg-[#F3F3F3] w-full h-[96px] rounded-[20px] p-4 relative"
//         >
//           <div className="w-full h-16 flex justify-between">
//             <div className="w-[172px] h-16 flex flex-col justify-between ">
//               <p className="poppins leading-4 font-semibold text-[11.11px] text-[#1d1e1d]">
//                 Gwagalada to Minna
//               </p>
//               <div className="flex flex-col gap-2 h-10">
//                 <div className="flex gap-3">
//                   <img src={calendarIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     Thurs. 9th July, 2023
//                   </p>
//                 </div>
//                 <div className="flex gap-3">
//                   <img src={clockIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     2hr : 30mins
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col justify-between h-[57px] items-end">
//               <p className="poppins font-bold text-[11.11px] leading-4 text-[#121212] ">
//                 ₦5,500
//               </p>
//               <div className="flex gap-2">
//                 <img
//                   className="h-3 w-3 xxsm:h-[10px] xxsm:w-[10px]"
//                   src={passengers}
//                   alt=""
//                 />
//                 <p className="w-fit text-[9.26px] xxsm:text-[8px] poppins text-[#949494]">
//                   4 passengers
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div
//           onClick={() => setShowStatus(true)}
//           className="bg-[#F3F3F3] w-full h-[96px] rounded-[20px] p-4 relative"
//         >
//           <div className="w-full h-16 flex justify-between">
//             <div className="w-[172px] h-16 flex flex-col justify-between ">
//               <p className="poppins leading-4 font-semibold text-[11.11px] text-[#1d1e1d]">
//                 Gwagalada to Minna
//               </p>
//               <div className="flex flex-col gap-2 h-10">
//                 <div className="flex gap-3">
//                   <img src={calendarIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     Thurs. 9th July, 2023
//                   </p>
//                 </div>
//                 <div className="flex gap-3">
//                   <img src={clockIcon} alt="" />
//                   <p className="poppins text-[9.26px] leading-3 text-[#949494]">
//                     2hr : 30mins
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col justify-between h-[57px] items-end">
//               <p className="poppins font-bold text-[11.11px] leading-4 text-[#121212] ">
//                 ₦5,500
//               </p>
//               <div className="flex gap-2">
//                 <img
//                   className="h-3 w-3 xxsm:h-[10px] xxsm:w-[10px]"
//                   src={passengers}
//                   alt=""
//                 />
//                 <p className="w-fit text-[9.26px] xxsm:text-[8px] poppins text-[#949494]">
//                   4 passengers
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       {showStatus && (
//         <TripHistory
//           updateShowStatus={
//             updateShowStatus
//           } /*currentStatus={currentStatus} updateCurrentStatus={updateCurrentStatus}*/
//         />
//       )}
//     </div>
//   );
// };

// export default Trips;
