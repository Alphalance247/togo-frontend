import { frame3 } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const TogoApp = () => {
  return (
    <section className="md:flex px-6 md:px-12 md:items-center my-20 bg-[#F2F2F2] md:max-h-[450px] rounded-3xl">
      <div className="md:w-1/2 space-y-8 pt-12 md:pt-0">
        <h1 className="text-3xl md:text-5xl font-semibold">
          Ride and Businesses Got Easier With To Go On The App
        </h1>
        <StoresBtn />
      </div>
      <div className="mt-10 md:-mb-28 self-end">
        <img
          src={frame3}
          width={500}
          height={500}
          className="w-full"
          alt="Mockup Image"
        />
      </div>
    </section>
  );
};

export default TogoApp;
