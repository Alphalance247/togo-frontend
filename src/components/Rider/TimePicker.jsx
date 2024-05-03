import { useState } from 'react';
// import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io';

const TimePicker = () => {
  const [selectedHour, setSelectedHour] = useState(1);
  const [selectedMinute, setSelectedMinute] = useState(0);
  const [isAM, setIsAM] = useState(true);

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleHourChange = (hour) => {
    setSelectedHour(hour);
  };

  const handleMinuteChange = (minute) => {
    setSelectedMinute(minute);
  };

  const toggleAMPM = () => {
    setIsAM(!isAM);
  };

  return (
    <div className="flex justify-between w-[60%] mx-auto">
      <div className="overflow-y-auto max-h-[200px]">
        {hours.map((hour) => (
          <div
            key={hour}
            className={`cursor-pointer py-2 text-lg w-10 h-10 poppins font-bold text-[27.65px] text-center ${hour === selectedHour ? 'text-black' : 'text-gray-400'}`}
            onClick={() => handleHourChange(hour)}
          >
            {hour}
          </div>
        ))}
      </div>
      <p className='self-center py-2 text-xl text-black poppins font-bold text-[27.65px] text-center'>:</p>
      <div className="overflow-y-auto max-h-[200px]">
        {minutes.map((minute) => (
          <div
            key={minute}
            className={`cursor-pointer py-2 text-lg w-10 h-10 poppins font-bold text-[27.65px] text-center ${minute === selectedMinute ? 'text-black' : 'text-gray-400'}`}
            onClick={() => handleMinuteChange(minute)}
          >
            {minute }
          </div>
        ))}
      </div>
      <div className="overflow-y-auto max-h-10 self-center w-10 h-10 poppins font-bold  text-center">
        <p className="cursor-pointer py-2 text-lg text-[19.26px] " onClick={toggleAMPM}>
          AM
        </p>
        <p className="cursor-pointer py-2 text-lg" onClick={toggleAMPM}>
          {'PM'}
        </p>
      </div>
    </div>
  );
};

export default TimePicker;
