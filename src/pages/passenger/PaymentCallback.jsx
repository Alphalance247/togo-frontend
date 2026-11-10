// import { useEffect, useState } from "react";
// import { useLocation, Link } from "react-router-dom";
// import axios from "axios";

// import success from "../../../assets/success.png";
// import failed from "../../../assets/failed.png";

// const PaymentCallback = () => {
//   const [data, setData] = useState(null);
//   const [state, setState] = useState("loading");

//   const query = new URLSearchParams(useLocation().search);

//   const reference = query.get("reference");
//   const trxref = query.get("trxref");

//   useEffect(() => {
//     const verifyPayment = async () => {
//       try {
//         const response = await axios.get(
//           `https://togo-development.togomobility.com/api/v1/payments/callback/?reference=${reference}&trxref=${trxref}`
//         );

//         setData(response.data);
//         setState(response.data.state);
//       } catch (error) {
//         console.error(error);
//         setState("failed");
//       }
//     };

//     if (reference) {
//       verifyPayment();
//     }
//   }, [reference, trxref]);

//   if (state === "loading") {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         Processing payment...
//       </div>
//     );
//   }

//   if (state === "pending") {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         Verifying payment...
//       </div>
//     );
//   }

//   if (state === "success") {
//     return (
//       <div className="max-w-[390px] mx-auto mt-24 text-center">
//         <img
//           src={success}
//           alt="success"
//           className="w-[180px] mx-auto"
//         />

//         <h2 className="font-bold text-xl mt-4">
//           Payment Successful
//         </h2>

//         <p className="mt-2">
//           Your booking has been confirmed.
//         </p>

//         <a
//             href="https://wa.me/+2348143912540"
//             target="_blank"
//             rel="noopener noreferrer"
//             >
//             <button className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg">
//                 Proceed to WhatsApp
//             </button>
//         </a>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-[390px] mx-auto mt-24 text-center">
//       <img
//         src={failed}
//         alt="failed"
//         className="w-[100px] mx-auto"
//       />

//       <h2 className="font-bold text-xl mt-4">
//         Payment Failed
//       </h2>

//       <p className="mt-2">
//         We could not verify your payment.
//       </p>

//       <a
//           href="https://wa.me/+2348143912540"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <button className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg">
//             Proceed to WhatsApp
//           </button>
//       </a>
//     </div>
//   );
// };

// export default PaymentCallback;

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

import success from "../../../assets/success.png";
import failed from "../../../assets/failed.png";

const devBaseURL = "http://localhost:8005/api/v1";
const productionBaseURL = "https://togo-production.togomobility.com/api/v1";

let baseUrl;

if (import.meta.env.DEV || process.env.ENV === "dev") {
  baseUrl = devBaseURL;
} else {
  baseUrl = productionBaseURL;
}

const PaymentCallback = () => {
  const [state, setState] = useState("loading");

  const query = new URLSearchParams(useLocation().search);

  const reference = query.get("reference");
  const trxref = query.get("trxref");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}/api/v1/payments/callback/`,
          {
            params: {
              reference,
              trxref,
            },
          },
        );

        setState(response.data.state);
      } catch (error) {
        console.error("Payment verification failed:", error);
        setState("failed");
      }
    };

    if (reference) {
      verifyPayment();
    } else {
      setState("failed");
    }
  }, [reference, trxref]);

  if (state === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Processing payment...
      </div>
    );
  }

  if (state === "pending") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Verifying payment...
      </div>
    );
  }

  if (state === "success") {
    return (
      <div className="max-w-[390px] mx-auto mt-24 text-center">
        <img
          src={success}
          alt="success"
          className="w-[180px] mx-auto"
        />

        <h2 className="font-bold text-xl mt-4">
          Payment Successful
        </h2>

        <p className="mt-2">
          Your booking has been confirmed.
        </p>

        <a
            href="https://wa.me/+2348143912540"
            target="_blank"
            rel="noopener noreferrer"
            >
            <button className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg">
                Proceed to WhatsApp
            </button>
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-[390px] mx-auto mt-24 text-center">
      <img
        src={failed}
        alt="failed"
        className="w-[100px] mx-auto"
      />

      <h2 className="font-bold text-xl mt-4">
        Payment Failed
      </h2>

      <p className="mt-2">
        We could not verify your payment.
      </p>

      <a
          href="https://wa.me/+2348143912540"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg">
            Proceed to WhatsApp
          </button>
      </a>
    </div>
  );
};

export default PaymentCallback;