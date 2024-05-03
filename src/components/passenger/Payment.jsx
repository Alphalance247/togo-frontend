import Card from '../../../assets/card.svg';
import Tag from '../../../assets/tag.svg';
import UserCard from '../../../assets/Frame 200.png'
import Money from '../../../assets/money.svg';
import NavigateBack from '../common/NavigateBack'

const Payment = () => {
    return (
      <>
        <div className=" bg-white ">
          <div className=" flex gap-[1rem] items-center justify-start mt-[1.5rem] ml-[1.5rem]">
          <NavigateBack
          currentRoute="Payment Method"
          previousRoute={'settings'}
          currentRouteWidth="46px"
        />
          </div>
          <div className="mt-[2rem] flex justify-center items-center">
            <img src={UserCard} alt="" />
          </div>

          <div className="mt-[1.5rem] flex gap-[1rem] justify-center items-center">
            <div className="w-40 h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex">
              <img src={Card} alt="" />
              <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
                Card
              </h1>
            </div>
            <div className="w-40 h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex">
              <img src={Money} alt="" />
              <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
                Cash
              </h1>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center mt-[1.5rem] ml-[1.6rem]">
            <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
              Promotion
            </h1>
            <div className="w-[334px] h-[3rem] rounded-[10px] justify-start items-center  bg-zinc-100 text-stone-900 gap-[13px] flex">
              <div className="w-5 h-5 justify-center items-center flex">
                <img src={Tag} className="w-5 h-5 ml-[1rem] relative" />
              </div>
              <input
                className="input-email  bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none"
                placeholder="Enter Promo code"
              />
            </div>
          </div>
        </div>
      </>
    );
  };

  export default Payment