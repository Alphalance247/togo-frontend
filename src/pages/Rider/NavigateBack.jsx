/* eslint-disable react/prop-types */
import { useNavigate, useLocation } from 'react-router-dom';
import arrowLeft from '../../../assets/rider-arrow-left.png';

const NavigateBack = ({ currentRoute, previousRoute, currentRouteWidth, role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (location.pathname !== '/') {
      navigate(-1);
    } else {
      const basePath = !role ? '/rider' : '/passenger';
      navigate(`${basePath}/${previousRoute}`);
    }
  };

  return (
    <div
      className={
        currentRouteWidth === '46px'
          ? `w-[102px] h-10 flex gap-4 items-center`
          : `w-full h-10 flex gap-4 items-center`
      }
    >
      <button
        onClick={handleBack}
        className="w-10 h-10 rounded-[10px] border p-2 flex gap-[10px] bg-white"
      >
        <img src={arrowLeft} alt="" />
      </button>
      <p
        className={`poppins w-[${currentRouteWidth}] h-6 font-semibold leading-6 text-lg text-[#121212]`}
      >
        {currentRoute}
      </p>
    </div>
  );
};

export default NavigateBack;