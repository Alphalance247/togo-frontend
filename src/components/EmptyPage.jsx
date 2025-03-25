/* eslint-disable react/prop-types */
const EmptyPage = ({text, fontSize}) => {
    return (
      <div className="w-full h-full">
        <p className={`poppins w-[90%] max-w-[640px] absolute top-1/2 h-6 font-medium text-sm  leading-6 text-gray-400 text-center`}>
          {text}
        </p>
      </div>
    );
  };

export default EmptyPage