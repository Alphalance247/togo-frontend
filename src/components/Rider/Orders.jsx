/* eslint-disable react-hooks/exhaustive-deps */
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { newNotification } from "../../reducers/notificationReducer";
import NavBar from "./NavBar";
import moneyOutline from "../../../assets/rider-money.png";
import fromHereToThere from "../../../assets/from-here-to-there.png";
import { addOrders, removeOrder } from "../../reducers/ordersReducer";
import { acceptOrder, getRiderOrders } from "../../services/rider";
import EmptyPage from "../common/EmptyPage";
import { toggleLoader } from "../../reducers/loaderReducer";

const Orders = () => {
  const orders = useSelector((state) => state.orders);
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getRiderOrders(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          dispatch(addOrders(response.data?.orders));
          const newOrder = [
            {
              id: 0,
              passenger: {
                id: 0,
                first_name: "Bola",
                last_name: "Joko",
                email: "string",
                phone_no: "string",
                created_at: "2019-08-24T14:15:22Z",
                user_picture: "http://example.com",
                is_verified: true,
                user_type: "rider",
                online_status: "string",
                rider_rating: "string",
              },
              route_from: "Bosso",
              bus_stop: "GK",
              rider_price: "500",
              trip_duration: "0hr 45mins",
              reference: "string",
              passenger_order_status: "Pending",
              rider_order_status: "Pending",
              rider_pay_ref: "59fd7b4d-1b74-430d-a8ef-c210978a7221",
              has_paid: true,
              order_datetime: "2019-08-24T14:15:22Z",
              accept_order: true,
              payment_type: "Pending",
              trip: 0,
              landmark: 0,
            },
            {
              id: 1,
              passenger: {
                id: 0,
                first_name: "Adams",
                last_name: "string",
                email: "string",
                phone_no: "string",
                created_at: "2019-08-24T14:15:22Z",
                user_picture: "http://example.com",
                is_verified: true,
                user_type: "rider",
                online_status: "string",
                rider_rating: "string",
              },
              route_from: "Bosso",
              bus_stop: "Kpakungu",
              rider_price: "400",
              trip_duration: "0hr 30mins",
              reference: "string",
              passenger_order_status: "Pending",
              rider_order_status: "Pending",
              rider_pay_ref: "59fd7b4d-1b74-430d-a8ef-c210978a7221",
              has_paid: true,
              order_datetime: "2019-08-24T14:15:22Z",
              accept_order: true,
              payment_type: "Pending",
              trip: 0,
              landmark: 0,
            },
          ];
          dispatch(addOrders(newOrder));
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch orders",
            extraMessage: error.message,
            type: "error",
          })
        );
      }
    };
    fetchOrders();
    // fetchOrders();
  }, []);

  const handleDecline = async (id) => {
    try {
      dispatch(toggleLoader(true));
      const formData = new FormData();
      formData.append("accept_order", false);
      const response = await acceptOrder(token, id, "decline")
      if (response.status === 200) {
        dispatch(toggleLoader(false));
        dispatch(removeOrder(id));
        dispatch(
          newNotification({
            message: "Order Declined!",
            extraMessage: "",
            type: "warning",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to decline order",
          extraMessage: error.message,
          type: "error",
        })
      );
    }
  };

  const handleAccept = async (id) => {
    try {
      dispatch(toggleLoader(true));
      const formData = new FormData();
      formData.append("accept_order", true);
      const response = await acceptOrder(token, id, formData)
      if (response.status === 200) {
        dispatch(toggleLoader(false));
        dispatch(removeOrder(id));
        dispatch(
          newNotification({
            message: "Order Accepted!",
            extraMessage: "",
            type: "success",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to accept order",
          extraMessage: error.message,
          type: "error",
        })
      );
    }
  };

  // console.log(orders);
  return (
    <div className="max-w-[390px] w-[90%] min-h-screen mx-auto pt-8 flex flex-col gap-4">
       
      <p className="poppins w-[68px] h-6 font-bold text-[20px] leading-6 text-[#121212]  ">
        Orders
      </p>
      {orders.length < 1 ? (
        <EmptyPage text={'There are currently no orders.'} />
      ) : (
        <div className="flex w-full flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="w-full h-[192px] rounded-[30px] py-4 px-[18px] flex flex-col gap-4 bg-[#F3F3F3] relative"
            >
              <div className="w-full h-10 pb-[6px] flex  justify-between">
                <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
                  <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
                    Name
                  </p>
                  <p className="poppins font-bold text-[13.11px] xs:text-[12px] leading-4 text-[#1d1e1d]">
                    {order.passenger.first_name}
                  </p>
                </div>
                <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
                  <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
                    Price
                  </p>
                  <p className="poppins font-bold text-[13.11px] xs:text-[12px]  leading-4 text-[#1d1e1d]">
                    N{order.rider_price}
                  </p>
                </div>
                <div className="w-[74px] h-[30px]  items-center flex rounded-[10px] py-1 px-2 bg-[#F8F1BA]  gap-[8px] ">
                  <img className="w-4" src={moneyOutline} alt="" />
                  <p className="poppins text-[13.11px] xs:text-[12px] leading-4 text-black">
                    Cash
                  </p>
                </div>
              </div>

              <div className="h-12 flex gap-4">
                <img className="w-3" src={fromHereToThere} alt="" />
                <div className="w-full h-12 flex justify-between">
                  <div className="w-[75px] h-12 flex flex-col gap-6 ">
                    <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
                      {order.route_from}
                    </p>
                    <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
                      {order.bus_stop}
                    </p>
                  </div>
                  <p className="poppins text-[10.26px] text-[#949494] w-fit self-end">
                    {order.trip_duration}
                  </p>
                </div>
              </div>

              <div className="w-full h-10 flex justify-between">
                <button
                  onClick={() => handleDecline(order.id)}
                  className="w-[142px] xs:w-[120px] xxsm:w-[105px] poppins justify-center h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] py-3 px-[46px] flex text-center items-center"
                >
                  Decline
                </button>
                <button
                  onClick={() => handleAccept(order.id)}
                  className="w-[142px] xs:w-[120px] xxsm:w-[105px] poppins h-10 justify-center rounded-[10px] bg-[#1d1e1d] py-3 px-[41px] flex text-center items-center text-white"
                >
                  Accept
                </button>
              </div>
            </div>
          ))}
        </div>
        //   <div className="flex w-full flex-col gap-4">
        //   <div className="w-full h-[192px] rounded-[30px] py-4 px-[18px] flex flex-col gap-4 bg-[#F3F3F3] relative">
        //     <div className="w-[90%] h-10 pb-[6px] flex gap-4 ">
        //       <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
        //         <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
        //           Name
        //         </p>
        //         <p className="poppins font-bold text-[13.11px] leading-4 text-[#1d1e1d]">
        //           Tola
        //         </p>
        //       </div>
        //       <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
        //         <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
        //           Price
        //         </p>
        //         <p className="poppins font-bold text-[13.11px] leading-4 text-[#1d1e1d]">
        //           N5000
        //         </p>
        //       </div>
        //       <div className="w-[84px] h-[30px]  items-center justify-self-start flex rounded-[10px] py-1 px-2 bg-[#F8F1BA]  gap-[8px] absolute right-4">
        //         <img className="w-4" src={moneyOutline} alt="" />
        //         <p className="poppins text-[13.11px] leading-4 text-black">
        //           Cash
        //         </p>
        //       </div>
        //     </div>

        //     <div className="h-12 flex gap-4">
        //       <img className="w-3" src={fromHereToThere} alt="" />
        //       <div className="w-[279.32px] h-12 flex gap-[150px]">
        //         <div className="w-[75px] h-12 flex flex-col gap-6 ">
        //           <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
        //             Gwagalada
        //           </p>
        //           <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
        //             Kubwa
        //           </p>
        //         </div>
        //         <p className="poppins text-[10.26px] text-[#949494] w-[40px]  self-end">
        //           1hr 10m
        //         </p>
        //       </div>
        //     </div>

        //     <div className="w-full h-10 flex justify-between">
        //       <button
        //       onClick={handleDecline}
        //        className="w-[142px] poppins h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] py-3 px-[46px] flex text-center items-center">
        //         Decline
        //       </button>
        //       <button
        //         onClick={handleAccept}
        //         className="w-[142px] poppins h-10 rounded-[10px] bg-[#1d1e1d] py-3 px-[41px] flex text-center items-center text-white"
        //       >
        //         Accept
        //       </button>
        //     </div>
        //   </div>
        //   <div className="w-full h-[192px] rounded-[30px] py-4 px-[18px] flex flex-col gap-4 bg-[#F3F3F3] relative">
        //     <div className="w-[90%] h-10 pb-[6px] flex gap-4 ">
        //       <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
        //         <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
        //           Name
        //         </p>
        //         <p className="poppins font-bold text-[13.11px] leading-4 text-[#1d1e1d]">
        //           Bola
        //         </p>
        //       </div>
        //       <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
        //         <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
        //           Price
        //         </p>
        //         <p className="poppins font-bold text-[13.11px] leading-4 text-[#1d1e1d]">
        //           N5000
        //         </p>
        //       </div>
        //       <div className="w-[84px] h-[30px]  items-center justify-self-start flex rounded-[10px] py-1 px-2 bg-[#F8F1BA]  gap-[8px] absolute right-4">
        //         <img className="w-4" src={moneyOutline} alt="" />
        //         <p className="poppins text-[13.11px] leading-4 text-black">
        //           Cash
        //         </p>
        //       </div>
        //     </div>

        //     <div className="h-12 flex gap-4">
        //       <img className="w-3" src={fromHereToThere} alt="" />
        //       <div className="w-[279.32px] h-12 flex gap-[150px]">
        //         <div className="w-[75px] h-12 flex flex-col gap-6 ">
        //           <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
        //             Gwagalada
        //           </p>
        //           <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
        //             Kubwa
        //           </p>
        //         </div>
        //         <p className="poppins text-[10.26px] text-[#949494] w-[40px]  self-end">
        //           1hr 10m
        //         </p>
        //       </div>
        //     </div>

        //     <div className="w-full h-10 flex justify-between">
        //       <button
        //       onClick={handleDecline}
        //        className="w-[142px] poppins h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] py-3 px-[46px] flex text-center items-center">
        //         Decline
        //       </button>
        //       <button
        //         onClick={handleAccept}
        //         className="w-[142px] poppins h-10 rounded-[10px] bg-[#1d1e1d] py-3 px-[41px] flex text-center items-center text-white"
        //       >
        //         Accept
        //       </button>
        //     </div>
        //   </div>
        // </div>
      )}
      <div className="w-full mb-24">
        <NavBar currentRoute={"orders"} />
      </div>
    </div>
  );
};

export default Orders;
