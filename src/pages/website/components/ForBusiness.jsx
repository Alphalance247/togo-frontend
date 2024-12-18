import { frame2 } from "../../../../assets";
import Hero from "./Hero";
import SlideFade from "./magicui/slide-fade";
import StoresBtn from "./StoresBtn";

const ForBusiness = () => {
  return (
    <SlideFade direction="left">
      <Hero
        head="Share Ride With Other Passengers Across Nigerian Cities On To - Go."
        paragraph=" With To-Go! You can share rides with event attendees, students,
            tourists and others, to generate more revenue providing different
            ride services."
        buttonsComponent={<StoresBtn />}
        image={{
          src: frame2,
          alt: "Ride Sharing Image",
        }}
        className="md:flex-row-reverse"
      />
    </SlideFade>
  );
};

export default ForBusiness;
