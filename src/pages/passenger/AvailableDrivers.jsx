import Star from "../../../assets/star.svg";
import Contact from "../../../assets/profile-2user.svg";
import Dot from "../../../assets/Ellipse 3.svg";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import EmptyPage from "@/components/EmptyPage";

const RideRequestCard = ({ request, isCounterOffer, onNavigate }) => {
  return (
    <div className="flex w-full flex-col justify-center items-center mt-[1rem] overflow-y-auto border-t-2 py-4">
      <div className="w-full h-[6rem] flex justify-between items-center xs:px-1">
        <div className="flex items-center gap-5 flex-1 min-w-0">
          <div className="object-cover object-center w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
            {request.rider.rider_picture ? (
              <img
                src={request.rider.rider_picture}
                alt={`${request.rider.first_name}'s profile`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </div>

          <div className="flex flex-col items-start justify-center gap-3 min-w-0 flex-1">
            <div className="flex flex-col items-start justify-between gap-2 w-full">
              <div className="flex items-center gap-4 w-full">
                <h2 className="text-stone-900 text-[11.11px] font-semibold font-['Poppins'] leading-none truncate">
                  {request.rider.first_name}
                </h2>
                {request.rider.rating && (
                  <div className="flex items-center justify-center gap-1 flex-shrink-0">
                    <img className="w-3 h-3 mt-[-2px]" src={Star} alt="" />
                    <p className="text-stone-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
                      {request.rider.rating}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-4 items-center">
                <p className="p-1 bg-yellow-100 rounded-[5px] text-stone-900 text-[9.26px] font-semibold font-['Poppins'] leading-none xs:text-[8px] whitespace-nowrap">
                  {request.rider.vehicle_type}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <img className="w-3 h-3 flex-shrink-0" src={Contact} alt="" />
                <p className="text-[7px] sm:text-[9px] font-normal font-['Poppins'] leading-none truncate">
                  {request.route_from}
                </p>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <img
                  className="w-[6px] h-[6px] flex-shrink-0"
                  src={Dot}
                  alt=""
                />
                <p className="text-[7px] sm:text-[9px] font-normal font-['Poppins'] leading-none truncate">
                  {request.route_to}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 items-end flex-shrink-0 ml-2">
          {isCounterOffer ? (
            <>
              <span className="text-neutral-900 text-[8.5px] font-semibold font-['Poppins'] leading-none whitespace-nowrap">
                ₦{request.min_price} - ₦{request.max_price}
              </span>
              <span className="text-[7px] text-gray-500 whitespace-nowrap">
                Counter Offer Range
              </span>
            </>
          ) : (
            <span className="text-neutral-900 text-[8.5px] font-semibold font-['Poppins'] leading-none whitespace-nowrap">
              ₦{request.price}
            </span>
          )}
          <div className="w-[60px] h-14 rounded-[5px] overflow-hidden flex-shrink-0">
            {request.rider.vehicle_pic ? (
              <img
                src={request.rider.vehicle_pic}
                alt="Vehicle"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" />
            )}
          </div>
        </div>
      </div>

      <div className="w-full mt-4">
        {isCounterOffer ? (
          <button
            onClick={() => onNavigate(request)}
            className="w-full poppins h-10 justify-center rounded-[10px] bg-[#1d1e1d] py-3 px-4 flex text-center items-center text-white text-sm"
          >
            Improve Your Ride Offer
          </button>
        ) : (
          <button
            onClick={() => onNavigate(request)}
            className="w-full poppins h-10 justify-center rounded-[10px] bg-[#1d1e1d] py-3 px-4 flex text-center items-center text-white text-sm"
          >
            Proceed to Pay
          </button>
        )}
      </div>
    </div>
  );
};

const AvailableDrivers = ({ rideRequests }) => {
  const loading = useSelector((state) => state.loader);
  const navigate = useNavigate();

  const handlePoceedToPayClick = (offer) => {
    navigate(
      `/passenger/payment/?rideRequestId=${offer.id}&riderId=${offer.rider.id}&price=${offer.price}`
    );
  };

  const handleCounterOfferClick = (offer) => {
    navigate(
      `/passenger/request-ride/?rideRequestId=${offer.ride_request_id}&CounterOfferId=${offer.id}&riderId=${offer.rider.id}&min_price=${offer.min_price}&max_price=${offer.max_price}&pickup=${offer.route_from}&destination=${offer.route_to}`
    );
  };

  if (loading) {
    return <div className="text-center mt-4">Loading...</div>;
  }

  if (
    !rideRequests.accepted_ride_requests.length &&
    !rideRequests.counter_offers.length
  ) {
    return <EmptyPage message="No ride requests available" />;
  }

  return (
    <div className="max-w-[640px] w-[90%] mx-auto">
      {rideRequests.accepted_ride_requests.length > 0 && (
        <>
          <h4 className="text-lg xs:text-base font-semibold py-4 mx-auto">
            Accepted Ride requests
          </h4>
          {rideRequests.accepted_ride_requests.map((request) => (
            <RideRequestCard
              key={request.id}
              request={request}
              isCounterOffer={false}
              onNavigate={handlePoceedToPayClick}
            />
          ))}
        </>
      )}

      {rideRequests.counter_offers.length > 0 && (
        <>
          <h4 className="text-lg font-semibold mb-2 mt-6">
            Ride Request Counter Offers
          </h4>
          {rideRequests.counter_offers.map((offer) => (
            <RideRequestCard
              key={offer.id}
              request={offer}
              isCounterOffer={true}
              onNavigate={handleCounterOfferClick}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default AvailableDrivers;
