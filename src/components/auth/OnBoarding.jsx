import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import FirstPage from '../common/FirstPage';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useNavigate } from 'react-router-dom';
import 'swiper/css';
import Image1 from '../../../assets/Image1.png';
import Image2 from '../../../assets/Image2.png';
import Image3 from '../../../assets/Image3.png';
import Frame1 from '../../../assets/Frame 23.png';
import Frame2 from '../../../assets/Frame 24.png';
import Frame3 from '../../../assets/Frame 22.png';

const OnBoardingOne = () => {
  return (
    <div className="flex flex-col w-[90%] max-w-[390px] mx-auto p-3">
      <div className="h-[10rem] w-full custom-bg mt-[5rem] relative">
        <img
          className="absolute top-[-1.5rem] ss:top-[-4rem]"
          src={Image1}
          alt=""
        />
      </div>
      <div className="w-full flex items-center justify-start p-7">
        <p className="typo text-[.95rem] leading-[16px] xs:text-[.85rem]">
          Your online rider passenger booking, ticketing platform to save you
          time waiting at the Bus stop
        </p>
      </div>
      <div className="h-[3rem] mb-5 ml-8 flex items-center justify-start">
        <img src={Frame2} alt="" />
      </div>
    </div>
  );
};

const OnBoardingTwo = () => {
  return (
    <div className="flex flex-col w-[90%] max-w-[390px] mx-auto p-3">
      <div className="h-[10rem] w-full mt-[4rem] mb-[1rem] relative">
        <img
          className="absolute top-[-1.5rem] ss:top-[-4rem]"
          src={Image2}
          alt=""
        />
      </div>
      <div className="w-full flex items-center justify-start p-7">
        <p className="typo text-[.95rem] leading-[16px] xs:text-[.85rem]">
          As a rider either private or public, get all needed passengers. Book a
          ride on the go in 1 minute with you.
        </p>
      </div>
      <div className="h-[3rem] mb-5 ml-8 flex items-center justify-start">
        <img src={Frame1} alt="" />
      </div>
    </div>
  );
};

const OnBoardingThree = () => {
  return (
    <div className="flex flex-col w-[90%] max-w-[390px] mx-auto p-3">
      <div className="h-[10rem] w-full mt-[4rem] mb-[1rem] relative">
        <img
          className="absolute top-[-4rem] ss:top-[-6.5rem]"
          src={Image3}
          alt=""
        />
      </div>
      <div className="w-full flex items-center justify-start p-7">
        <p className="typo text-[.95rem] leading-[16px] xs:text-[.85rem]">
          As a passenger, book a ride, Get your ticket with a rider on same
          route as you to move faster.
        </p>
      </div>
      <div className="h-[3rem] mb-5 ml-8 flex items-center justify-start">
        <img src={Frame3} alt="" />
      </div>
    </div>
  );
};

const OnBoarding = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Simulate loading delay with setTimeout
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timeout); // Cleanup on unmount
  }, []);

  return <>{loading ? <FirstPage /> : <SwipeableComponent />}</>;
};

export default OnBoarding;

const SwipeableComponent = () => {
  const navigate = useNavigate();
  const hasVisitedRef = useRef(false);

  useEffect(() => {
    if (hasVisitedRef.current) {
      return;
    }
    hasVisitedRef.current = true;

    const visited = localStorage.getItem('visitedToGo');
    if (visited) {
      navigate('/signin');
    } else {
      localStorage.setItem('visitedToGo', 'true');
    }
  }, [navigate]);

  return (
    <>
      <div className="carousel">
        <Swiper
          spaceBetween={5}
          slidesPerView={1}
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
          breakpoints={{
            320: {
              spaceBetween: 40,
            },
            412: {
              spaceBetween: 5,
            },
          }}
        >
          <SwiperSlide>
            <OnBoardingOne />
          </SwiperSlide>
          <SwiperSlide>
            <OnBoardingTwo />
          </SwiperSlide>
          <SwiperSlide>
            <OnBoardingThree />
          </SwiperSlide>
        </Swiper>
      </div>

      <Link className="" to="/signup/passenger">
        <div className="h-[3rem] btn max-w-[340px] w-[85%]">
          <button className="typo-next w-[100%] xs:text-[.85rem]">
            Get Started
          </button>
        </div>
      </Link>
      <div className="flex items-center justify-center mt-3">
        <p className="typo xs:text-[.85rem]">
          Have an account?{' '}
          <Link
            to="/signin"
            className="text-black font-bold xs:text-[.85rem]"
            href="#"
          >
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
};
