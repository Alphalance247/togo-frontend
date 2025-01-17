/* eslint-disable react/prop-types */
const EmptyPage = ({text}) => {
    return (
      <div className="w-full h-full">
        <p className="poppins w-[90%] max-w-[640px] absolute top-1/2 h-6 font-medium xxsm:text-[16px] text-[20px] leading-6 text-gray-400 text-center">
          {text}
        </p>
      </div>
    );
  };

export default EmptyPage