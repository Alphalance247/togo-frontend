/* eslint-disable react/prop-types */
import { useNavigate, useLocation } from 'react-router-dom';
import arrowLeft from '../../assets/rider-arrow-left.png';

const NavigateBack = ({ currentRoute, previousRoute, currentRouteWidth, inbox }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.pathname !== '/') {
      navigate(-1);
    } else {
      navigate(`/passenger/${previousRoute}`);
    }
  };

  return (
    <div
      className={
        currentRouteWidth === '46px'
          ? `w-[102px] h-10 flex items-center`
          : `w-full h-10 flex items-center`
      }
    >
      <button
        onClick={handleBack}
        className={`w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] mt-4 ${!inbox && 'ml-4'}  bg-white`}
      >
        <img src={arrowLeft} alt="" />
      </button>
      <p
        className={`poppins w-[${currentRouteWidth}] h-6 mt-4 ml-4 font-semibold leading-6 text-lg `}
      >
        {currentRoute}
      </p>
    </div>
  );
};

export default NavigateBack;