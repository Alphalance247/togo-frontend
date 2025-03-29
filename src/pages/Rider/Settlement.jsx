import NavigateBack from "./NavigateBack";
import BankPicker from "./BankPicker";
import { useEffect, useState } from "react";
import { newNotification } from "../../reducers/notificationReducer";
import { useDispatch, useSelector } from "react-redux";
import { getAccountDetails, postAccountDetails } from "../../services/rider";
import { toggleLoader } from "../../reducers/loaderReducer";

const Settlement = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);

  const updateShowModal = (value) => {
    setShowModal(value);
  };

  useEffect(() => {
    const fetchAccountDetails = async () => {
      try {
        dispatch(toggleLoader(true))
        const response = await getAccountDetails(token);
        if (response.status === 200) {
        const bankCode = (response.data.bank_code)?.toString();
        console.log(typeof(bankCode));
          dispatch(toggleLoader(false));
          setSelectedBank({
            name: response.data.bank_name,
            code: bankCode,
          });
          setAccountNumber(response.data.account_number);
          setAccountName(response.data.account_name);
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch account details",
            extraMessage: error.message,
            type: "error",
          })
        );
      }
    };
    fetchAccountDetails();
  }, []);

  const handlePostAccountDetails = async () => {
    try {
      dispatch(toggleLoader(true))
      const formData = new FormData();
      formData.append("bank_code", selectedBank.code);
      formData.append("account_number", accountNumber);
      const bankCode = selectedBank.code;
      console.log(bankCode)
      const response = await postAccountDetails(token, formData);
      if (response.status === 201) {
        dispatch(toggleLoader(false));
        setAccountNumber(response.data.account_number);
        setAccountName(response.data.account_name);
        dispatch(
          newNotification({
            message: "Account saved succesfully",
            extraMessage: '',
            type: "success",
          })
        );
      } else {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: 'Please try again or send report',
            type: "error",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to save account details",
          extraMessage: error.message,
          type: "error",
        })
      );
      console.log(error);
    }
  };
  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <div className=" w-full ">
        <NavigateBack
          currentRoute="Account Settlement"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>

      <div className="w-full flex flex-col gap-6">
         
        <div
          className="w-full h-16 flex flex-col gap-2"
          onClick={() => setShowModal(true)}
        >
          <p className="w-fit leading-4 poppins text-[13.33px] text-[#121212] ">
            Bank Name
          </p>
          <div className="w-full h-10 bg-[#f3f3f3] rounded-[10px] p-3 outline-none">
            <p className="w-fit text-[14px]">{selectedBank?.name}</p>
          </div>
        </div>

        <label className="w-full h-16 flex flex-col gap-2">
          <p className="w-fit leading-4 poppins text-[13.33px] text-[#121212] ">
            Account Number
          </p>
          <input
            placeholder="0786516852"
            className="w-full no-spinner h-10 bg-[#f3f3f3] rounded-[10px] p-3 outline-none text-[14px]"
            type="number"
            value={accountNumber}
            onChange={(e) => {
              setAccountNumber(e.target.value);
              setAccountName('')
            }}
          />
        </label>

        <label
          className={`w-full h-16 flex flex-col gap-2 ${
            accountName ? "flex" : "hidden"
          }`}
        >
          <p className="w-fit leading-4 poppins text-[13.33px] text-[#121212] ">
            Account Name
          </p>
          <input
            placeholder="Hayatudeen Abdulrahman"
            className="w-full h-10 bg-[#f3f3f3] rounded-[10px] p-3 outline-none"
            type="text"
            readOnly
            value={accountName}
          />
        </label>

         <div
          onClick={handlePostAccountDetails}
          className="w-full flex"
        >
          <div className="w-full h-12 py-3 mb-4 bg-stone-900 rounded-[10px] justify-start items-start inline-flex">
            <button className="w-[100%] text-white text-base font-medium font-['Poppins'] leading-normal">
              Save
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <BankPicker
          updateShowModal={updateShowModal}
          selectedBank={selectedBank}
          setSelectedBank={setSelectedBank}
        />
      )}
    </div>
  );
};

export default Settlement;
