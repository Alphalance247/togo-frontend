import EmptyPage from "../common/EmptyPage";
import NavigateBack from "../common/NavigateBack";
const Promotion = () => {
  return (
    <div className="max-w-[390px] h-screen fixed w-full mx-auto mt-4 mb-2">
      <div className="w-full">
        <NavigateBack
          currentRoute="Promotions"
          previousRoute={`settings`}
        />
      </div>
      <div className="flex justify-center ml-4">
        <EmptyPage text={"Not availble. Coming soon."} />
      </div>
    </div>
  );
};

export default Promotion;
