/* eslint-disable react/prop-types */
import Picker from "react-mobile-picker";
// import { useState } from "react";

const TimePicker = ({ updateShowModal, pickerValue, setPickerValue, handleSaveTime }) => {
  const optionGroups = {
    hour: [...Array(12).keys()].map((s) =>
      s.toString().length === 1 && s !== 9 ? "0" + (s + 1) : s + 1
    ),
    minute: [...Array(60).keys()].map((s) =>
      s.toString().length === 1 ? "0" + s : s
    ),
    format: ["AM", "PM"],
  };

  return (
    <div
      onClick={() => updateShowModal(false)}
      className="fixed z-50 top-0 bottom-0 right-0 left-0 flex justify-center items-end bg-black bg-opacity-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] z-[100] h-[378px] p-3 rounded-[30px] rounded-b-[10px] bg-white"
      >
        <p className="poppins text-center flex justify-center font-bold  text-[20px] text-[#121212] ">
          Pick Time
        </p>
        <div className="relative w-[80%] mx-auto">
          <Picker
            //  optionGroups={optionGroups}
            value={pickerValue}
            onChange={setPickerValue}
            itemHeight={40}
            height={216}
            wheelMode="normal"
          >
            {Object.keys(optionGroups).map((name) => (
              <Picker.Column key={name} name={name}>
                {optionGroups[name].map((option) => (
                  <Picker.Item key={option} value={option}>
                    {({ selected }) => (
                      /* Use the `selected` state ti conditionally style the selected item */
                      <div
                        className={`w-10 h-10 poppins text-[27.65px] text-center leading-10 font-bold ${
                          selected ? "text-[#121212]" : "text-[#f0eeee]"
                        }`}
                      >
                        {option}
                      </div>
                    )}
                  </Picker.Item>
                ))}
              </Picker.Column>
            ))}
          </Picker>
          <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 font-bold w-3 h-10 poppins text-[27.65px] leading-10 text-center ">
            :
          </div>
          <div className="absolute top-1/2 left-[66.66%] transform -translate-x-1/2 -translate-y-1/2 font-bold w-3 h-10 poppins text-[27.65px] leading-10 text-center ">
            :
          </div>
        </div>

        <div className="w-full">
          <button
            className="w-3/4 h-12 mx-auto bg-[#1d1e1d] text-white rounded-[10px] poppins py-3 px-[150px] text-[20px] mt-5 flex justify-center leading-6 font-medium"
            onClick={() => handleSaveTime()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimePicker;
