import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { w3cwebsocket as W3CWebSocket } from "websocket";
import greenCheck from "../../../assets/greenCheckIcon.png";
import NotificationErrorIcon from "../../../assets/notification-error-icon.png";

const LargeSizedNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { token } = useSelector((state) => state.user);
  const { user } = useSelector((state) => state.user);
  const userType = user?.user_type
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const setupWebSocket = () => {
    const socket = new W3CWebSocket(
      `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-passenger/?token=${token}`
    );

    socket.onopen = () => {
      console.log("Connected to WebSocket server");
    };

    socket.onmessage = (event) => {
      const parsedMessage = JSON.parse(event.data);
      if (parsedMessage.type === "notify.passenger.acceptdecline") {
        const { message, data: { acc_dec } } = parsedMessage;

        // Save the message and status to local storage for easy retrieval
        const rideInfo = {
          rideStatus: acc_dec === 'accepted' ? 'accepted' : 'declined',
          rideMessage: message,
        };
        localStorage.setItem("rideInfo", JSON.stringify(rideInfo));

        setMessage(message);
        setStatus(acc_dec);
        setIsVisible(true);
      }
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("Disconnected from WebSocket server");
    };

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.close();
    };
  };

  const initializeNotification = () => {
    // 1. If user type is not passenger, return early
    if (userType !== "passenger") return;

    // 2. Retrieve ride status and message from local storage
    const storedRideInfo = localStorage.getItem("rideInfo");
    if (storedRideInfo) {
      const { rideStatus, rideMessage } = JSON.parse(storedRideInfo);

      // 3. If it exists, set the message and status state to the value extracted,
      if (rideStatus && rideMessage) {
        setMessage(rideMessage);
        setStatus(rideStatus);

        // 4. Make the component visible
        setIsVisible(true);

        // 5. Return early
        return;
      }
    }

    // 6. Continue to WebSocket connection setup if no stored data
    return setupWebSocket();
  };

  useEffect(() => {
    const cleanup = initializeNotification();

    // Cleanup function
    return () => {
      if (cleanup) cleanup();
    };
  }, [token, userType]);

  const handleLinkClick = () => {
    // Clear the local storage rideInfo
    localStorage.removeItem("rideInfo");
    setIsVisible(false);
  };

  const getStyle = () => {
    switch (status) {
      case "accepted":
        return "border-[#88FFC5] bg-[#EAFFF5]";
      default:
        return "border-[#FFCDCD] bg-[#FFEFEF]";
    }
  };

  return (
    isVisible && (
      <div
        className={`w-[90%] max-w-[390px] fixed top-4 z-[200] poppins h-[192px] rounded-[30px] border ${getStyle()} py-6 px-[22px] mx-auto mt-4 flex gap-6`}
      >
        <img src={status === "accepted" ? greenCheck : NotificationErrorIcon} className="w-6 h-6" alt="Notification Icon" />
        <div className="flex flex-col gap-4 h-10 items-start">
          <p className="text-[14.75px]">{message}</p>
          {status === "accepted" ? (
            <p className="text-[14.75px]">
              You can now <span className="font-bold">Proceed to Pay</span>
            </p>
          ) : (
            <p className="text-[14.75px]">
              You can book a <span className="font-bold">new ride</span>
            </p>
          )}

          {status === "accepted" ? (
            <Link
              to="/passenger/proceed_to_pay"
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
              onClick={handleLinkClick}
            >
              Proceed to Pay
            </Link>
          ) : (
            <Link
              to="/passenger/order"
              className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
              onClick={handleLinkClick}
            >
              Book new ride
            </Link>
          )}
        </div>
      </div>
    )
  );
};

export default LargeSizedNotification;














// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { w3cwebsocket as W3CWebSocket } from "websocket";
// import greenCheck from "../../../assets/greenCheckIcon.png";
// import NotificationErrorIcon from "../../../assets/notification-error-icon.png";

// const LargeSizedNotification = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const { token } = useSelector((state) => state.user);
//   const [message, setMessage] = useState("");
//   const [status, setStatus] = useState("");

//   useEffect(() => {
//     // 1.if user type is not passenger return
//     // 2.else
//     // 3.retrieve ride acc/dec status from the localstorage
//     // 4.if it exists set the message and status state to the value extracted,
//     // 5.make the component visible
//     // 6.and return
//     // 7.else continue to the next line

//     const socket = new W3CWebSocket(
//       `wss://togo-backend-2e254d713f2f.herokuapp.com/ws/notify-passenger/?token=${token}`
//     );

//     socket.onopen = () => {
//       console.log("Connected to WebSocket server");
//     };

//     socket.onmessage = (event) => {
//       const parsedMessage = JSON.parse(event.data);
//       if (parsedMessage.type === "notify.passenger.acceptdecline") {
//         // 8.save the message and status to the localstorage for easy retrieval
//         setMessage(parsedMessage.message);
//         setStatus(parsedMessage.data.acc_dec);
//         console.log(status);
//         setIsVisible(true);
//       }
//     };

//     socket.onerror = (error) => {
//       console.error("WebSocket error:", error);
//     };

//     socket.onclose = () => {
//       console.log("Disconnected from WebSocket server");
//     };

//     // Clean up WebSocket connection on component unmount
//     if (socket.readyState === 1)
//       return () => {
//         socket.close();
//       };
//   }, [token]);

//   const handleLinkClick = () => {
//     //9.clear the local storage acc/dec status
//     setIsVisible(false);
//   };

//   const getStyle = () => {
//     switch (status) {
//       case "accepted":
//         return "border-[#88FFC5] bg-[#EAFFF5]";
//       default:
//         return "border-[#FFCDCD] bg-[#FFEFEF]";
//     }
//   };

//   return (
//     isVisible && (
//       <div
//         className={`w-[90%] max-w-[390px] fixed top-4 z-[200] poppins h-[192px] rounded-[30px] border ${getStyle()} py-6 px-[22px]  mx-auto mt-4 flex gap-6`}
//       >
//         <img src={status === "accepted" ? greenCheck : NotificationErrorIcon} className="w-6 h-6" alt="Green Check" />
//         <div className="flex flex-col gap-4 h-10 items-start">
//           <p className="text-[14.75px]">{message}</p>
//           {status === "accepted" ? (
//             <p className="text-[14.75px]">
//               You can now <span className="font-bold">Proceed to Pay</span>
//             </p>
//           ) : (
//             <p className="text-[14.75px]">
//             You can book a <span className="font-bold">new ride</span>
//           </p>
//           )}

//           {status === "accepted" ? (
//             <Link
//               to="/passenger/proceed_to_pay"
//               className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
//               onClick={handleLinkClick}
//             >
//               Proceed to Pay
//             </Link>
//           ) : (
//             <Link
//               to="/passenger/order"
//               className="w-full h-10 py-3 bg-[#1d1e1d] text-white rounded-[10px] flex items-center justify-center"
//               onClick={handleLinkClick}
//             >
//               Book new ride
//             </Link>
//           )}
//         </div>
//       </div>
//     )
//   );
// };

// export default LargeSizedNotification;


