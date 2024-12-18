import { useState, useEffect, useRef } from "react";
import NavigateBack from "./NavigateBack";
import addButton from "../../../assets/addButton.png";
import minusButton from "../../../assets/minusButton.png";
import { getLandmarks, postLandmarks } from "../../services/rider";
import { getLandmarkSuggestions } from "../../services/common";
import { useDispatch, useSelector } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer";
import {
  addLandMark,
  addLandmarks,
  removeLandmark,
  updateLandmark,
} from "../../reducers/landmarksReducer";
import { toggleLoader } from "../../reducers/loaderReducer";

const BusStops = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const landmarks = useSelector((state) => state.landmarks);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeLandmarkId, setActiveLandmarkId] = useState(null);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    const fetchLandmarks = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getLandmarks(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          if (response.data?.length < 1) {
            const landmarkData = [
              {
                id: 0,
                rider_route: 0,
                route_to: "",
                rider_price: "",
              },
            ];
            dispatch(addLandmarks(landmarkData));
          } else dispatch(addLandmarks(response.data));
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch landmarks",
            extraMessage: error.message,
            type: "error",
          })
        );
      }
    };
    fetchLandmarks();
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  const handleSearchLandmarks = async (query) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }


    searchTimeoutRef.current = setTimeout(async () => {
      try {
    console.log('Search triggered with query:', query); // Debug log

        const results = await getLandmarkSuggestions(query);
        setSuggestions(results);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
        setSuggestions([]);
      }
    }, 300);
  };

  const handleAddLandmark = () => {
    function generateRandomId() {
      const min = 10000;
      const max = 10000000000;
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    let isNoEmptyField = false;
    landmarks.map((landmark) => {
      if (landmark.route_to && landmark.rider_price) {
        isNoEmptyField = true;
        return;
      } else {
        isNoEmptyField = false;
        return;
      }
    });

    if (isNoEmptyField) {
      dispatch(
        addLandMark({
          id: generateRandomId(),
          rider_route: 0,
          route_to: "",
          rider_price: "",
        })
      );
    } else {
      dispatch(
        newNotification({
          message: "Empty fields!",
          extraMessage: "Fill all empty fields to add",
          type: "warning",
        })
      );
    }
  };

  const handleRemoveLandmark = (id) => {
    dispatch(removeLandmark(id));
  };

  const handleLandmarkChange = (e, id, price) => {
    const value = e.target.value;
    dispatch(
      updateLandmark({
        id,
        route_to: value,
        rider_price: price,
      })
    );
    setActiveLandmarkId(id);
    handleSearchLandmarks(value);
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (suggestion, id, price) => {
    dispatch(
      updateLandmark({
        id,
        route_to: suggestion,
        rider_price: price,
      })
    );
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handlePriceChange = (e, id, route_to) => {
    dispatch(
      updateLandmark({
        id,
        route_to,
        rider_price: e.target.value,
      })
    );
  };

  const handleHttpUpdateLandmarks = async () => {
    let isNoEmptyField = false;
    landmarks.map((landmark) => {
      if (landmark.route_to && landmark.rider_price) {
        isNoEmptyField = true;
        return;
      } else {
        isNoEmptyField = false;
        return;
      }
    });

    if (!isNoEmptyField) {
      dispatch(
        newNotification({
          message: "Empty fields!",
          extraMessage: "Remove or fill empty fields to update",
          type: "warning",
        })
      );
      return;
    }

    try {
      dispatch(toggleLoader(true));
      const httpLandmarks = landmarks.map(landmark => ({
        route_to: landmark.route_to,
        rider_price: landmark.rider_price,
      }));

      const response = await postLandmarks(token, httpLandmarks);
      if (response.status === 201) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Updated landmarks successfully",
            extraMessage: "",
            type: "success",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to update landmarks",
          extraMessage: error.message,
          type: "warning",
        })
      );
    }
  };

  return (
    <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <div className="w-full">
        <NavigateBack
          currentRoute="Bus Stops"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>
      
      <div className="w-full flex flex-col gap-6">
        {landmarks?.map((landmark, index) =>
          index === 0 ? (
            <div key={landmark.id} className="relative">
              <div className="w-full h-[152px] flex flex-col justify-between">
                <div className="relative">
                  <input
                    placeholder="Landmark"
                    className="w-full h-[72px] rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                    type="text"
                    value={landmark.route_to}
                    onChange={(e) =>
                      handleLandmarkChange(e, landmark.id, landmark.rider_price)
                    }
                    onBlur={() => {
                      setTimeout(() => setShowSuggestions(false), 200);
                    }}
                  />
                  {showSuggestions && suggestions.length > 0 && activeLandmarkId === landmark.id && (
                    <div className="absolute z-50 w-full max-h-60 overflow-y-auto bg-white border border-gray-400 rounded-lg shadow-lg hide-scrollbar">
                      {suggestions.map((suggestion, idx) => (
                        <div
                          key={idx}
                          className="p-3 hover:bg-gray-100 cursor-pointer"
                          onClick={() => 
                            handleSuggestionClick(suggestion, landmark.id, landmark.rider_price)
                          }
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  placeholder="Price"
                  className="w-full h-[72px] no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                  type="number"
                  value={landmark.rider_price}
                  onChange={(e) =>
                    handlePriceChange(e, landmark.id, landmark.route_to)
                  }
                />
              </div>
              <img
                onClick={handleAddLandmark}
                className="absolute right-4 top-1/3 cursor-pointer"
                src={addButton}
                alt=""
              />
            </div>
          ) : (
            <div key={landmark.id} className="relative">
              <div className="w-full h-[152px] flex flex-col justify-between">
                <div className="relative">
                  <input
                    placeholder="Landmark"
                    className="w-full h-[72px] rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                    type="text"
                    value={landmark.route_to}
                    onChange={(e) =>
                      handleLandmarkChange(e, landmark.id, landmark.rider_price)
                    }
                    onBlur={() => {
                      setTimeout(() => setShowSuggestions(false), 200);
                    }}
                  />
                  {showSuggestions && suggestions.length > 0 && activeLandmarkId === landmark.id && (
                    <div className="absolute z-50 w-full max-h-60 overflow-y-auto bg-white border border-gray-200 rounded-b-lg shadow-lg">
                      {suggestions.map((suggestion, idx) => (
                        <div
                          key={idx}
                          className="p-3 hover:bg-gray-100 cursor-pointer"
                          onClick={() => 
                            handleSuggestionClick(suggestion, landmark.id, landmark.rider_price)
                          }
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  placeholder="Price"
                  className="w-full h-[72px] no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                  type="number"
                  value={landmark.rider_price}
                  onChange={(e) =>
                    handlePriceChange(e, landmark.id, landmark.route_to)
                  }
                />
              </div>
              <img
                className="absolute right-4 top-1/3 cursor-pointer"
                onClick={() => handleRemoveLandmark(landmark.id)}
                src={minusButton}
                alt=""
              />
            </div>
          )
        )}

        <div onClick={handleHttpUpdateLandmarks} className="w-full flex">
          <div className="w-full h-12 py-3 mb-4 bg-stone-900 rounded-[10px] justify-start items-start inline-flex">
            <button className="w-[100%] text-white text-base font-medium font-['Poppins'] leading-normal">
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusStops;























// import NavigateBack from "./NavigateBack";
// import addButton from "../../../assets/addButton.png";
// import minusButton from "../../../assets/minusButton.png";
// import { useEffect } from "react";
// import { getLandmarks, postLandmarks } from "../../services/rider";
// import { useDispatch, useSelector } from "react-redux";
// import { newNotification } from "../../reducers/notificationReducer";
// import {
//   addLandMark,
//   addLandmarks,
//   removeLandmark,
//   updateLandmark,
// } from "../../reducers/landmarksReducer";
// import { toggleLoader } from "../../reducers/loaderReducer";

// const BusStops = () => {
//   const dispatch = useDispatch();
//   const { token } = useSelector((state) => state.user);
//   const landmarks = useSelector((state) => state.landmarks);
//   useEffect(() => {
//     const fetchLandmarks = async () => {
//       try {
//         dispatch(toggleLoader(true));
//         const response = await getLandmarks(token);
//         if (response.status === 200) {
//           dispatch(toggleLoader(false));
//           if (response.data?.length < 1) {
//             const landmarkData = [
//               {
//                 id: 0,
//                 rider_route: 0,
//                 route_to: "",
//                 rider_price: "",
//               },
//             ];
//             dispatch(addLandmarks(landmarkData));
//           } else dispatch(addLandmarks(response.data));
//         }
//       } catch (error) {
//         dispatch(toggleLoader(false));
//         dispatch(
//           newNotification({
//             message: "Failed to fetch landmarks",
//             extraMessage: error.message,
//             type: "error",
//           })
//         );
//       }
//     };
//     fetchLandmarks();
//   }, []);
//   const handleAddLandmark = () => {
//     function generateRandomId() {
//       const min = 10000;
//       const max = 10000000000;
//       return Math.floor(Math.random() * (max - min + 1)) + min;
//     }
//     let isNoEmptyField = false;
//     landmarks.map((landmark) => {
//       if (landmark.route_to && landmark.rider_price) {
//         isNoEmptyField = true;
//         return;
//       } else {
//         isNoEmptyField = false;
//         return;
//       }
//     });
//     if (isNoEmptyField) {
//       dispatch(
//         addLandMark({
//           id: generateRandomId(),
//           rider_route: 0,
//           route_to: "",
//           rider_price: "",
//         })
//       );
//     } else {
//       dispatch(
//         newNotification({
//           message: "Empty fields!",
//           extraMessage: "Fill all empty fields to add",
//           type: "warning",
//         })
//       );
//     }
//   };
//   const handleRemoveLandmark = (id) => {
//     dispatch(removeLandmark(id));
//   };
//   const handleLandmarkChange = (e, id, price) => {
//     dispatch(
//       updateLandmark({
//         id,
//         route_to: e.target.value,
//         rider_price: price,
//       })
//     );
//   };

//   const handlePriceChange = (e, id, route_to) => {
//     dispatch(
//       updateLandmark({
//         id,
//         route_to,
//         rider_price: e.target.value,
//       })
//     );
//   };

//   const handleHttpUpdateLandmarks = async () => {
//     let isNoEmptyField = false;
//     landmarks.map((landmark) => {
//       if (landmark.route_to && landmark.rider_price) {
//         isNoEmptyField = true;
//         return;
//       } else {
//         isNoEmptyField = false;
//         return;
//       }
//     });
//     if (!isNoEmptyField) {
//       dispatch(
//         newNotification({
//           message: "Empty fields!",
//           extraMessage: "Remove or fill empty fields to update",
//           type: "warning",
//         })
//       );
//       return;
//     }

//     try {
//       dispatch(toggleLoader(true));
//       const httpLandmarks = landmarks.map(landmark => (
//         {
//           route_to: landmark.route_to,
//           rider_price: landmark.rider_price,
//         }
//       ))
//       // console.log('httpLandmarks: ',)
//       // const formData = new FormData();
//       // formData.append('landmarks', httpLandmarks);
//       const response = await postLandmarks(token, httpLandmarks);
//       if (response.status === 201) {
//         dispatch(toggleLoader(false));
//         dispatch(
//           newNotification({
//             message: "Updated landmarks succesfully",
//             extraMessage: "",
//             type: "success",
//           })
//         );
//       }

//     } catch (error) {
//       dispatch(toggleLoader(false));
//       dispatch(
//         newNotification({
//           message: "Failed to update landmarks",
//           extraMessage: error.message,
//           type: "warning",
//         })
//       );
//     }
//   };
//   return (
//     <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
//       <div className=" w-full ">
//         <NavigateBack
//           currentRoute="Bus Stops"
//           previousRoute={"settings"}
//           currentRouteWidth=""
//         />
//       </div>
       
//       <div className="w-full flex flex-col gap-6">
//         {landmarks?.map((landmark, index) =>
//           index === 0 ? (
//             <div key={landmark.id} className="relative">
//               <div className="w-full h-[152px] flex flex-col justify-between ">
//                 <input
//                   placeholder="Landmark"
//                   className="w-full h-[72px] rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="text"
//                   value={landmark.route_to}
//                   onChange={(e) =>
//                     handleLandmarkChange(e, landmark.id, landmark.rider_price)
//                   }
//                 />
//                 <input
//                   placeholder="Price"
//                   className="w-full h-[72px] no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="number"
//                   value={landmark.rider_price}
//                   onChange={(e) =>
//                     handlePriceChange(e, landmark.id, landmark.route_to)
//                   }
//                 />
//               </div>
//               <img
//                 onClick={handleAddLandmark}
//                 className="absolute right-4 top-1/3 cursor-pointer"
//                 src={addButton}
//                 alt=""
//               />
//             </div>
//           ) : (
//             <div key={landmark.id} className="relative">
//               <div className="w-full h-[152px] flex flex-col justify-between ">
//                 <input
//                   placeholder="Landmark"
//                   className="w-full h-[72px] rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="text"
//                   value={landmark.route_to}
//                   onChange={(e) =>
//                     handleLandmarkChange(e, landmark.id, landmark.rider_price)
//                   }
//                 />
//                 <input
//                   placeholder="Price"
//                   className="w-full h-[72px] no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="number"
//                   value={landmark.rider_price}
//                   onChange={(e) =>
//                     handlePriceChange(e, landmark.id, landmark.route_to)
//                   }
//                 />
//               </div>
//               <img
//                 className="absolute right-4 top-1/3 cursor-pointer"
//                 onClick={() => handleRemoveLandmark(landmark.id)}
//                 src={minusButton}
//                 alt=""
//               />
//             </div>
//           )
//         )}

//         <div onClick={handleHttpUpdateLandmarks} className="w-full flex">
//           <div className="w-full h-12 py-3 mb-4 bg-stone-900 rounded-[10px] justify-start items-start inline-flex">
//             <button className="w-[100%] text-white text-base font-medium font-['Poppins'] leading-normal">
//               Update
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BusStops;