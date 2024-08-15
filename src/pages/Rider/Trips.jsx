import EmptyPage from "../../components/EmptyPage";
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


