/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import EmptyPage from "../../components/EmptyPage";
import NaijaStates from 'naija-state-local-government';


const LGAPicker = ({ updateShowLGAModal, selectedState, selectedLGA, setSelectedLGA }) => {
  const [LGAs, setLGAs] = useState([]);
  

  useEffect(() => {
    setLGAs(NaijaStates.lgas(selectedState).lgas)
  }, []);

 
  return (
    <div
      onClick={() => updateShowLGAModal(false)}
      className="fixed z-50 top-0 bottom-0 right-0 left-0 flex justify-center items-end bg-black bg-opacity-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] z-[100] h-[578px] p-3 rounded-[30px] rounded-b-[10px] bg-white"
      >
        <p className="poppins text-center flex justify-center font-bold  text-[20px] text-[#121212] ">
          Select Local Government Area
        </p>

        { LGAs.length > 0 ? (<div
          className="relative w-[90%] mx-auto h-[400px] overflow-y-auto"
        >
          {LGAs.map((LGA) => (
            <div
              id={`state-${LGA}`}
              className={`leading-10 font-medium capitalize ${
                selectedLGA === LGA ? "" : "text-gray-400"
              } ${LGA.length > 29 ? "text-[16px]" : "text-lg"}`}
              key={LGA}
              value={LGA}
              onClick={() => setSelectedLGA(LGA)}
            >
              {LGA}
            </div>
          ))}
        </div>) : (<EmptyPage text={'Fetching states, ...'}/>)}

        <div onClick={() => updateShowLGAModal(false)} className="w-full">
          <button  className="w-3/4 h-12 mx-auto bg-[#1d1e1d] text-white rounded-[10px] poppins py-3 px-[150px] text-[20px] mt-5 flex justify-center leading-6 font-medium">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default LGAPicker;
