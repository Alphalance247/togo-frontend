/* eslint-disable react/prop-types */

// eslint-disable-next-line react/prop-types
const Schedule = ({updateSchedule, isClickedDays, updateIsClickedDays, toggleRef}) => {

  const handleIsClickedDays = (id) => {
    if (isClickedDays.allDaysToggled) {
      return;
    }
    const updatedClickedDays = {
      ...isClickedDays,
      [id]: !isClickedDays[id],
      allDaysToggled: false,
    };
    updateIsClickedDays(updatedClickedDays);

    const scheduleArray = [];

    for (const key in updatedClickedDays) {
      if (updatedClickedDays[key]) {
        if (key !== "allDaysToggled") scheduleArray.push(parseInt(key));
      }
    }

    scheduleArray.sort((a, b) => a - b);
    updateSchedule(scheduleArray);
  };

  const handleAllDaysClick = (isToggled) => {
    const scheduleArray = [];

    // check for clicked days
    for (const key in isClickedDays) {
      if (isClickedDays[key]) {
        if (key !== "allDaysToggled") scheduleArray.push(parseInt(key));
      }
    }
    updateIsClickedDays({
      ...isClickedDays,
      allDaysToggled: isToggled,
    });
    if (isToggled) {
      updateSchedule([0, 1, 2, 3, 4, 5, 6]);
    } else {
      scheduleArray.sort((a, b) => a - b);
      updateSchedule(scheduleArray);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full flex justify-between items-center">
        <div className="w-[12rem] text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
          Schedule
        </div>
        <div className="w-[9rem] flex justify-between items-center ">
          <div className=" text-gray-500">|</div>
          <div className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            All-Day
          </div>
          <div>
            <label className="switch">
              <input type="checkbox" />
              <span
                onClick={() => handleAllDaysClick(!isClickedDays.allDaysToggled)}
                ref={toggleRef}
                className="slider round"
              ></span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex-col w-full justify-start items-start gap-2 inline-flex">
        <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
          Pick a Day
        </label>
        <div className="flex w-full justify-between">
          <div
            onClick={() => handleIsClickedDays(0)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[0] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              M
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(1)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[1] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              T
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(2)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[2] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              W
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(3)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[3] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              T
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(4)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[4] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              F
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(5)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[5] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              S
            </p>
          </div>
          <div
            onClick={() => handleIsClickedDays(6)}
            className={`w-10 h-10 xxsm:w-8 xxsm:h-8 px-4 py-3 ${
              isClickedDays[6] || isClickedDays.allDaysToggled
                ? "bg-stone-900 text-white"
                : "bg-zinc-100"
            } rounded-[10px] flex-col justify-center items-center gap-2.5 inline-flex`}
          >
            <p className="text-sm font-normal font-['Poppins'] leading-none">
              S
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;