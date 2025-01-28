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
                route_from: "",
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
        console.log("Search triggered with query:", query); // Debug log

        const results = await getLandmarkSuggestions(query);
        setSuggestions(results);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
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

    const allFieldsFilled = landmarks.every(
      (landmark) =>
        landmark.route_from?.trim() &&
        landmark.route_to?.trim() &&
        landmark.rider_price?.toString().trim()
    );

    if (allFieldsFilled) {
      dispatch(
        addLandMark({
          id: generateRandomId(),
          rider_route: 0,
          route_from: "",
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
    if (landmarks.length > 1)
      dispatch(removeLandmark(id));
  };

  const handleRouteToChange = (e, id, price, routeFrom) => {
    const value = e.target.value;
    dispatch(
      updateLandmark({
        id,
        route_to: value,
        rider_price: price,
        route_from: routeFrom,
      })
    );
    setActiveLandmarkId(id);
    handleSearchLandmarks(value);
    setShowSuggestions(true);
  };

  const handleRouteFromChange = (e, id, route_to, price) => {
    const value = e.target.value;
    dispatch(
      updateLandmark({
        id,
        route_from: value,
        route_to,
        rider_price: price,
      })
    );
  };

  const handleSuggestionClick = (suggestion, id, price, route_from) => {
    dispatch(
      updateLandmark({
        id,
        route_to: suggestion,
        rider_price: price,
        route_from,
      })
    );
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handlePriceChange = (e, id, route_to, route_from) => {
    dispatch(
      updateLandmark({
        id,
        route_to,
        rider_price: e.target.value,
        route_from,
      })
    );
  };

  const handleHttpUpdateLandmarks = async () => {
    const allFieldsFilled = landmarks.every(
      (landmark) =>
        landmark.route_from?.trim() &&
        landmark.route_to?.trim() &&
        landmark.rider_price?.toString().trim()
    );

    if (!allFieldsFilled) {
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
      const httpLandmarks = landmarks.map((landmark) => ({
        route_from: landmark.route_from,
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
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <div className="w-full">
        <NavigateBack
          currentRoute="Bus Stops"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>

      <div className="w-full flex flex-col gap-6">
        {landmarks?.map((landmark, index) => (
          <div key={landmark.id} className="relative">
            <div className={`w-full flex flex-col`}>
              <div className="relative">
                <input
                  placeholder="From"
                  className="w-full h-[72px] rounded-[10px] mb-2 py-4 px-6 bg-[#f3f3f3] outline-none"
                  type="text"
                  value={landmark.route_from}
                  onChange={(e) =>
                    handleRouteFromChange(
                      e,
                      landmark.id,
                      landmark.route_to,
                      landmark.rider_price
                    )
                  }
                />
                <input
                  placeholder="To"
                  className="w-full h-[72px] rounded-[10px] mb-2 py-4 px-6 bg-[#f3f3f3] outline-none"
                  type="text"
                  value={landmark.route_to}
                  onChange={(e) =>
                    handleRouteToChange(
                      e,
                      landmark.id,
                      landmark.rider_price,
                      landmark.route_from
                    )
                  }
                  onBlur={() => {
                    setTimeout(() => setShowSuggestions(false), 200);
                  }}
                />
                {showSuggestions &&
                  suggestions.length > 0 &&
                  activeLandmarkId === landmark.id && (
                    <div className="absolute z-50 w-full max-h-60 overflow-y-auto bg-white border border-gray-400 rounded-lg shadow-lg">
                      {suggestions.map((suggestion, idx) => (
                        <div
                          key={idx}
                          className="p-3 hover:bg-gray-100 cursor-pointer"
                          onClick={() =>
                            handleSuggestionClick(
                              suggestion,
                              landmark.id,
                              landmark.rider_price,
                              landmark.route_from
                            )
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
                className="w-full h-10 no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                type="number"
                value={landmark.rider_price}
                onChange={(e) =>
                  handlePriceChange(
                    e,
                    landmark.id,
                    landmark.route_to,
                    landmark.route_from
                  )
                }
              />
            </div>
            <img
              onClick={
                index === 0 && landmark.route_from && landmark.route_to && landmark.rider_price
                  ? handleAddLandmark
                  : () => handleRemoveLandmark(landmark.id)
              }
              className={`absolute right-4 ${
                index === 0 ? "top-1/4" : "top-1/4"
              } cursor-pointer`}
              src={index === 0 && landmark.route_from && landmark.route_to && landmark.rider_price ? addButton : minusButton}
              alt=""
            />
          </div>
        ))}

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
