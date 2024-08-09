import { hero } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const Hero = () => {
  return (
    <section className="md:flex gap-20 md:items-center mb-20 md:mb-40">
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-4xl md:text-6xl font-semibold">
          Get Ready To Go, From Anywhere You Are, To Anywhere You Want
        </h1>
        <p>
          With To-Go, you can effortlessly book rides at your bus stop with
          exact prices to your destination. Choose your driver, no geo-location
          billing, enjoy and experience happiness.
        </p>
        <StoresBtn />
      </div>
      <div className="mt-10 md:mt-0">
        <img
          src={hero}
          width={500}
          height={500}
          className="w-full"
          alt="Hero Image"
        />
      </div>
    </section>
  );
};

export default Hero;
