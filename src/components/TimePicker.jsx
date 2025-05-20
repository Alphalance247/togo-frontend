/* eslint-disable react/prop-types */
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatTime, getTimePeriod } from "../pages/website/utils/dateTimeValidations";

const TimePicker = ({ updateShowModal, pickerValue, setPickerValue, handleSaveTime }) => {
  const handleTimeChange = (e) => {
    const [hours, minutes] = e.target.value.split(":").map(Number);
    const newPeriod = pickerValue.format;
    
    setPickerValue({
      ...pickerValue,
      hour: hours.toString().padStart(2, "0"),
      minute: minutes.toString().padStart(2, "0")
    });
  };

  const handlePeriodChange = (period) => {
    setPickerValue({
      ...pickerValue,
      format: period
    });
  };

  return (
    <div className="fixed z-50 top-0 bottom-0 right-0 left-0 flex justify-center items-end bg-black bg-opacity-50">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] z-[100] p-6 rounded-[30px] rounded-b-[10px] bg-white"
      >
        <p className="poppins text-center flex justify-center font-bold text-[20px] text-[#121212] mb-6">
          Pick Time
        </p>
        
        <div className="flex items-center justify-between px-6 py-3 bg-gray-100 rounded-xl">
          <input
            type="time"
            value={`${pickerValue.hour}:${pickerValue.minute}`}
            onChange={handleTimeChange}
            className="bg-transparent w-[4.5rem] outline-none text-lg appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-clear-button]:hidden [&::-webkit-datetime-edit-ampm-field]:hidden"
          />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" className="p-0">
                <span className="mr-2">{pickerValue.format}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-24 p-0">
              <Button
                className="w-full rounded-t-lg rounded-b-none"
                onClick={() => handlePeriodChange("AM")}
              >
                AM
              </Button>
              <Button
                className="w-full rounded-t-none rounded-b-lg"
                onClick={() => handlePeriodChange("PM")}
              >
                PM
              </Button>
            </PopoverContent>
          </Popover>
        </div>

        <div className="w-full mt-6">
          <button
            className="w-3/4 h-12 mx-auto bg-[#1d1e1d] text-white rounded-[10px] poppins py-3 px-[150px] text-[20px] flex justify-center leading-6 font-medium"
            onClick={handleSaveTime}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimePicker;
