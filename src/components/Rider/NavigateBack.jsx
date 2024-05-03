/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import arrowLeft from '../../../assets/rider-arrow-left.png';

const NavigateBack = ({ currentRoute, previousRoute, currentRouteWidth, role }) => {
  return (
    <div
      className={
        currentRouteWidth === '46px'
          ? `w-[102px] h-10 flex gap-4 items-center`
          : `w-full h-10 flex gap-4 items-center`
      }
    >
      {console.log(role)}
      <Link
        to={!role ? `/rider/${previousRoute}` : `/passenger/${previousRoute}`}
        className="w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] bg-white "
      >
        <img src={arrowLeft} alt="" />
      </Link>
      <p
        className={`poppins w-[${currentRouteWidth}] h-6 font-semibold leading-6 text-lg text-[#121212]`}
      >
        {currentRoute}
      </p>
    </div>
  );
};

export default NavigateBack;
