import EmptyPage from "../common/EmptyPage";
import NavigateBack from "../common/NavigateBack";
const PassengerTrips = () => {
  return (
    <div className="w-[90%] max-w-[390px] mx-auto mt-4 mb-2">
      <div className="w-full">
        <NavigateBack
          currentRoute="Trips"
          previousRoute={`settings`}
        />
      </div>
      <EmptyPage text={"Not availble. Coming soon."} />
    </div>
  );
};

export default PassengerTrips;
