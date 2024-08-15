/* eslint-disable react/prop-types */
import { useState, useRef  } from 'react';
import greenCallIcon from '../../../assets/greenCallIcon.png'
import redCallIcon from '../../../assets/redCallIcon.png'
import grayCallIcon from '../../../assets/grayCallIcon.png'
import EmptyPage from '../../components/EmptyPage';

const Calls = ({activeTab, handleMessagesClick}) => {
  const swiperRef = useRef(null);
  const [initialX, setInitialX] = useState(0);

  const handleTouchStart = (event) => {
    setInitialX(event.touches[0].clientX);
  };

  const handleTouchMove = (event) => {
    const currentX = event.touches[0].clientX;
    const deltaX = currentX - initialX;

    if (Math.abs(deltaX) > 50) { // Adjust threshold as needed
      event.preventDefault();
      if (deltaX > 0) {
        // Handle swipe to the right (e.g., go to next slide)
        
      } else {
        // Handle swipe to the left (e.g., go to previous slide)
        if (activeTab === "Messages")
          handleMessagesClick()
      }
    }
  };
  return (
    <div
      // onClick={handleClick}
      onTouchStart={handleTouchStart} 
      onTouchMove={handleTouchMove}
      ref={swiperRef}
      className="w-full min-h-[77vh] flex flex-col gap-6"
    >
      <EmptyPage text={'Calls is not availble. Coming soon.'} />
      {/* <div className="w-full flex flex-col gap-3 mt-4">
          <p className="w-[35px] h-4 poppins 11.11px leading-4 text-[#1d1e1d] font-medium">Today</p>
          <div className="w-full flex flex-col gap-3 ">
            <div className="w-full h-12 rounded-[10px] py-2 px-4 flex items-end gap-[93px] bg-[#f3f3f3] ">
              <div className="w-[178px] h-8 flex gap-[15px] items-center">
                <img src={greenCallIcon} alt="" />
                <p className='w-[131px]'>Tola David</p>
              </div>
              <p className='poppins text-[9.26px] text-[#121212] leading-4 w-[37px] h-4 '>9:23 am</p>
            </div>
          </div>
      </div>

      <div className="w-full flex flex-col gap-3 mt-4">
          <p className="w-[35px] h-4 poppins 11.11px leading-4 text-[#1d1e1d] font-medium">Yesterday</p>
          <div className="w-full flex flex-col gap-3 ">
            <div className="w-full h-12 rounded-[10px] py-2 px-4 flex items-end gap-[93px] bg-[#f3f3f3] ">
              <div className="w-[178px] h-8 flex gap-[15px] items-center">
                <img src={redCallIcon} alt="" />
                <p className='w-[131px]'>Aliya Ahmed</p>
              </div>
              <p className='poppins text-[9.26px] text-[#121212] leading-4 w-[37px] h-4 '>9:23 am</p>
            </div>
          </div>
      </div>

      <div className="w-full flex flex-col gap-3 mt-4">
          <p className="w-[12ch] h-4 poppins 11.11px leading-4 text-[#1d1e1d] font-medium">September 20</p>
          <div className="w-full flex flex-col gap-3 ">
            <div className="w-full h-12 rounded-[10px] py-2 px-4 flex items-end gap-[93px] bg-[#f3f3f3] ">
              <div className="w-[178px] h-8 flex gap-[15px] items-center">
                <img src={grayCallIcon} alt="" />
                <p className='w-[131px]'>Adam Badmus</p>
              </div>
              <p className='poppins text-[9.26px] text-[#121212] leading-4 w-[37px] h-4 '>9:23 am</p>
            </div>
          </div>
      </div> */}

    </div>
  );
};

export default Calls;
