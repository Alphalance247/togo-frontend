import EmptyPage from "../common/EmptyPage";
import NavigateBack from "../common/NavigateBack";
const PaymentSettings = () => {
  return (
    <div className="w-[90%] max-w-[390px] mx-auto mt-4 mb-2">
      <div className="w-full ml-4">
        <NavigateBack
          currentRoute="Payment Method"
          previousRoute={`settings`}
        />
      </div>
      <EmptyPage text={"Not availble. Coming soon."} />
    </div>
  );
};

export default PaymentSettings;
