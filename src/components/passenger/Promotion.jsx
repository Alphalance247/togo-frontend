import Promo from '../../../assets/Group 18.png';

import NavigateBack from "../common/NavigateBack"
  const Promotion = () => {
    return (
      <>
        <div className="fixed inset-0 z-50  w-screen h-screen bg-white ">
        <NavigateBack
          currentRoute="Promotion"
          previousRoute={'settings'}
          currentRouteWidth="46px"
        />
          </div>
          <div className="w-[350px] h-[358px]  flex items-center justify-center">
            <img className="w-[100%] h-[100%]" src={Promo} />
          </div>
          <div className="flex flex-col items-center justify-center gap-[.8rem]">
            <h1 className="text-center text-stone-900 text-base font-bold font-['Poppins'] leading-normal">
              No Promo Today!
            </h1>
            <p className="text-center text-stone-900 text-sm font-normal font-['Poppins'] leading-normal">
              You might be lucky tomorrow.
            </p>
          </div>
        {/* </div> */}
      </>
    );
  };

export default Promotion