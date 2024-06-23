/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import arrowLeft from '../../../assets/rider-arrow-left.png';

const NavigateBack = ({ currentRoute, previousRoute, currentRouteWidth, inbox }) => {
  return (
    <div
      className={
        currentRouteWidth === '46px'
          ? `w-[102px] h-10 flex items-center`
          : `w-full h-10 flex items-center`
      }
    >
      <Link
        to={`/passenger/${previousRoute}`}
        className={`w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] mt-4 ${!inbox && 'ml-4'}  bg-white`}
      >
        <img src={arrowLeft} alt="" />
      </Link>
      <p
        className={`poppins w-[${currentRouteWidth}] h-6 mt-4 ml-4 font-semibold leading-6 text-lg `}
      >
        {currentRoute}
      </p>
    </div>
  );
};

export default NavigateBack;
