import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import messageProfilePic1 from "../../../assets/message-profile-pic-2.png";
import editIcon from "../../../assets/rider-edit-icon.png";
import Money from '../../../assets/money.svg';
import arrowRight from "../../../assets/rider-arrow-right.png";
import Tag from '../../../assets/tag.svg';
import mapIcon from "../../../assets/rider-map.png";
import locationIcon from "../../../assets/rider-location.png";
import cardIcon from "../../../assets/rider-card.png";
import logoutIcon from "../../../assets/rider-logout.png";
import clockIcon from "../../../assets/rider-clock-grey.png";
import infoCircle from "../../../assets/rider-info-circle.png";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signout } from "../../utils";

const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const handleLogout = () => {
    signout(navigate, dispatch);
  };
  return (
    <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <p className="poppins font-bold w-fit left-6 text-[20px] text-[#121212] ">
        Settings
      </p>
      <div className="w-full h-[496px] flex flex-col gap-8">
        <div className="w-full h-16 flex justify-between">
          <div className="w-fit h-16 flex gap-3">
            <img
              className="w-16 h-16 object-cover object-center rounded-full"
              src={user.user_picture}
              alt=""
            />
            <div className="w-fit h-11 flex flex-col gap-1 self-center">
              <p className="poppins font-semibold leading-6 text-[#121212]">
                {`${user.first_name} ${user.last_name}`}
              </p>
              <p className="poppins text-[11.11px] leading-4 text-[#949494]">
                {user.phone_no}
              </p>
            </div>
          </div>
          <Link to="/passenger/settings/profile">
            <img
              className="w-[50px] h-[50px] self-center"
              src={editIcon}
              alt=""
            />
          </Link>
        </div>
        {/* Horizontal Line */}
        <div className="w-full border-b border-[#dddddd]"></div>
        <div className="w-full flex flex-col gap-8 h-[368px]">
          <Link to="/passenger/settings/payment">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={Money} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Payment Method
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/passenger/settings/promotion">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={Tag} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Promotion
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
         
          <Link to="/passenger/settings/trips">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={clockIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Trips
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to={'/passenger/settings/support'} className="w-full h-8 pr-2 flex justify-between items-center">
            <div className="w-fit p-2 flex gap-4 items-center">
              <img className="w-5 h-5" src={cardIcon} alt="" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Support
              </p>
            </div>
            <img className="w-5 h-5" src={arrowRight} alt="" />
          </Link>
          <div
            onClick={handleLogout}
            className="w-full h-8 cursor-pointer pr-2 flex justify-between items-center"
          >
            <div className="w-fit p-2 flex gap-4 items-center">
              <img className="w-5 h-5" src={logoutIcon} alt="" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Logout
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full mb-24">
        <NavBar currentRoute={"settings"} />
      </div>
    </div>
  );
};

export default Settings;

// import { Link } from 'react-router-dom';
// import Avatar from '../../../assets/Ellipse 1.png';
// import Edit from '../../../assets/edit-2.svg';
// import Card from '../../../assets/card.svg';
// import Tag from '../../../assets/tag.svg';
// import Clock from '../../../assets/clock.svg';

// import LogOut from '../../../assets/logout.svg';
// import InfoCircle from '../../../assets/info-circle.svg';
// import RightArrow from '../../../assets/arrow-right.svg';
// import LeftArrow from '../../../assets/arrow-left.svg';
// import UserCard from '../../../assets/Frame 200.png';
// import { useState } from 'react';
// import NavBar from './NavBar';

// const Settings = () => {
//   const [modals, setModals] = useState([false, false, false, false, false]);
//   const openModal = (id) => {
//     const updateModal = modals.map((modal, index) => {
//       if (index === id) {
//         return true;
//       }
//     });
//     setModals(updateModal);
//   };
//   const closeModal = (id) => {
//     const updateModal = modals.map((modal, index) => {
//       if (index === id) {
//         return false;
//       }
//     });
//     setModals(updateModal);
//   };

//   const Payement = ({ isOpen, onClose, children }) => {
//     if (!isOpen) return null;
//     return (
//       <>
//         <div className="fixed inset-0 z-50 w-screen h-screen bg-white ">
//           <div className=" flex gap-[1rem] items-center justify-start mt-[1.5rem] ml-[1.5rem]">
//             <div
//               onClick={() => {
//                 closeModal(0);
//               }}
//               className="w-10 h-10 p-2 rounded-[10px] border border-zinc-400 items-center justify-center "
//             >
//               <img className="w-6 h-6" src={LeftArrow} alt="" />
//             </div>
//             <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
//               Payment Method
//             </h1>
//           </div>
//           <div className="mt-[2rem] flex justify-center items-center">
//             <img src={UserCard} alt="" />
//           </div>

//           <div className="mt-[1.5rem] flex gap-[1rem] justify-center items-center">
//             <div className="w-40 h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex">
//               <img src={Card} alt="" />
//               <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
//                 Card
//               </h1>
//             </div>
//             <div className="w-40 h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex">
//               <img src={Money} alt="" />
//               <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
//                 Cash
//               </h1>
//             </div>
//           </div>
//           <div className="flex flex-col items-start justify-center mt-[1.5rem] ml-[1.6rem]">
//             <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
//               Promotion
//             </h1>
//             <div className="w-[334px] h-[3rem] rounded-[10px] justify-start items-center  bg-zinc-100 text-stone-900 gap-[13px] flex">
//               <div className="w-5 h-5 justify-center items-center flex">
//                 <img src={Tag} className="w-5 h-5 ml-[1rem] relative" />
//               </div>
//               <input
//                 className="input-email  bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none"
//                 placeholder="Enter Promo code"
//               />
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   };
//   const Promotion = ({ isOpen, onClose, children }) => {
//     if (!isOpen) return null;
//     return (
//       <>
//         <div className="fixed inset-0 z-50  w-screen h-screen bg-white ">
//           <div className=" flex gap-[1rem] items-center justify-start mt-[1.5rem] ml-[1.5rem]">
//             <div
//               onClick={() => {
//                 closeModal(1);
//               }}
//               className="w-10 h-10 p-2 rounded-[10px] border border-zinc-400 items-center justify-center "
//             >
//               <img className="w-6 h-6" src={LeftArrow} alt="" />
//             </div>
//             <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
//               Promotion
//             </h1>
//           </div>
//           <div className="w-[350px] h-[358px] ml-[1.5rem] mt-[1rem] flex items-center justify-center">
//             <img className="w-[100%] h-[100%]" src={Promo} />
//           </div>
//           <div className="flex flex-col items-center justify-center gap-[.8rem]">
//             <h1 className="text-center text-stone-900 text-base font-bold font-['Poppins'] leading-normal">
//               No Promo Today!
//             </h1>
//             <p className="text-center text-stone-900 text-sm font-normal font-['Poppins'] leading-normal">
//               You might be lucky tomorrow.
//             </p>
//           </div>
//         </div>
//       </>
//     );
//   };
//   const Trips = ({ isOpen, onClose, children }) => {
//     if (!isOpen) return null;

//     const Trip = () => {
//       return (
//         <>
//           <div className="w-[340px] h-[72px] bg-zinc-100 rounded-[10px] flex  items-center">
//             <div className="w-[20%] flex items-center justify-center">
//               <img src={Avatar} alt="" />
//             </div>
//             <div className="flex flex-col items-start justify-center gap-[.7rem]">
//               <p className="text-stone-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
//                 Daniel Rasheed
//               </p>
//               <p className="w-[118px] text-neutral-400 text-[11.11px] font-normal font-['Poppins'] leading-none">
//                 Gwagalada to Minna
//               </p>
//             </div>
//             <div className="w-[5rem]"></div>
//             <div className="flex flex-col justify-center items-center gap-[.7rem]">
//               <p className="p-1 bg-yellow-100 rounded-[5px] text-stone-900 text-[9.26px] font-semibold font-['Poppins'] leading-none">
//                 Active
//               </p>
//               <h1 className="text-neutral-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
//                 N 5,500
//               </h1>
//             </div>
//           </div>
//         </>
//       );
//     };

//     return (
//       <>
//         <div className="fixed inset-0 z-50  w-screen h-screen bg-white ">
//           <div className=" flex gap-[1rem] items-center justify-start mt-[1.5rem] ml-[1.5rem]">
//             <div
//               onClick={() => {
//                 closeModal(2);
//               }}
//               className="w-10 h-10 p-2 rounded-[10px] border border-zinc-400 items-center justify-center "
//             >
//               <img className="w-6 h-6" src={LeftArrow} alt="" />
//             </div>
//             <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
//               Trips
//             </h1>
//           </div>
//           <div className="mt-[1.5rem] flex flex-col justify-center items-center gap-[1rem]">
//             <Trip />
//             <Trip />
//             <Trip />
//             <Trip />
//             <Trip />
//             <Trip />
//             <Trip />
//           </div>
//         </div>
//       </>
//     );
//   };
//   const Support = ({ isOpen, onClose, children }) => {
//     if (!isOpen) return null;
//     return (
//       <>
//         <div className="fixed inset-0 z-50  w-screen h-screen bg-white ">
//           <div>
//             <div
//               onClick={() => {
//                 closeModal(3);
//               }}
//               className="w-10 h-10 p-2 rounded-[10px] border border-zinc-400 items-center justify-center "
//             >
//               <img className="w-6 h-6" src={LeftArrow} alt="" />
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   };
//   const About = ({ isOpen, onClose, children }) => {
//     if (!isOpen) return null;
//     return (
//       <>
//         <div className="fixed inset-0 z-50  w-screen h-screen bg-white ">
//           <div>
//             <div
//               onClick={() => {
//                 closeModal(4);
//               }}
//               className="w-10 h-10 p-2 rounded-[10px] border border-zinc-400 items-center justify-center "
//             >
//               <img className="w-6 h-6" src={LeftArrow} alt="" />
//             </div>
//           </div>
//         </div>
//       </>
//     );
//   };

//   return (
//     <>
//       <Payement
//         isOpen={modals[0]}
//         onClose={() => {
//           closeModal(0);
//         }}
//       />

//       <Promotion
//         isOpen={modals[1]}
//         onClose={() => {
//           closeModal(1);
//         }}
//       />
//       <Trips
//         isOpen={modals[2]}
//         onClose={() => {
//           closeModal(2);
//         }}
//       />
//       <Support
//         isOpen={modals[3]}
//         onClose={() => {
//           closeModal(3);
//         }}
//       />
//       <About
//         isOpen={modals[4]}
//         onClose={() => {
//           closeModal(5);
//         }}
//       />
//       <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal mt-[2rem] ml-[1.5rem]">
//         Settings
//       </div>
//       <div className="flex justify-center items-center mt-[1.5rem] ">
//         <div className="w-[340px] h-16 justify-start items-center gap-[102px] inline-flex ">
//           <div className="justify-start items-center gap-4 flex">
//             <img className="w-16 h-16 rounded-full" src={Avatar} />
//             <div className="w-[118px] flex-col justify-start items-start gap-1 inline-flex">
//               <div className="self-stretch text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
//                 Teju Ifeanyiwa
//               </div>
//               <div className="self-stretch text-neutral-400 text-[11.11px] font-normal font-['Poppins'] leading-none">
//                 +234 812 345 6789
//               </div>
//             </div>
//           </div>
//           <div className="p-2.5 justify-start items-start gap-2.5 flex">
//             <div className="w-5 h-5 justify-center items-center flex">
//               <img src={Edit} alt="" />
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="w-[330px] ml-[1.5rem] border-b-[1.4px] border-zinc-300  mt-[2.3rem]"></div>

//       <div className="flex flex-col justify-center items-center mt-[2rem] gap-[2rem]">
//         <div
//           onClick={() => {
//             openModal(0);
//           }}
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={Money} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               Payment Method
//             </h1>
//           </div>
//           <img className="w-4 h-4 opacity-50" src={RightArrow} alt="" />
//         </div>
//         <div
//           onClick={() => {
//             openModal(1);
//           }}
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={Tag} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               Promotion
//             </h1>
//           </div>
//           <img className="w-4 h-4 opacity-50" src={RightArrow} alt="" />
//         </div>
//         <div
//           onClick={() => {
//             openModal(2);
//           }}
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={Clock} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               Trips
//             </h1>
//           </div>
//           <img className="w-4 h-4 opacity-50" src={RightArrow} alt="" />
//         </div>
//         <div
//           onClick={() => {
//             openModal(3);
//           }}
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={Card} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               Support
//             </h1>
//           </div>
//           <img className="w-4 h-4 opacity-50" src={RightArrow} alt="" />
//         </div>
//         <div
//           onClick={() => {
//             openModal(4);
//           }}
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={InfoCircle} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               About
//             </h1>
//           </div>
//           <img className="w-4 h-4 opacity-50" src={RightArrow} alt="" />
//         </div>
//         <Link
//           to="/signin"
//           className="w-[340px] flex justify-between items-center"
//         >
//           <div className=" flex gap-3  justify-between items-center">
//             <img className="w-6 h-6 opacity-50" src={LogOut} alt="" />
//             <h1 className="text-stone-900 text-[1.2rem] font-normal font-['Poppins'] leading-none">
//               Logout
//             </h1>
//           </div>
//         </Link>
//       </div>

//       <div className="w-full mb-24">
//         <NavBar currentRoute={"settings"} />
//       </div>
//     </>
//   );
// };

// export default Settings;
