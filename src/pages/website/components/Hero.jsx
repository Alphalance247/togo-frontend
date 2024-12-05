// import { hero } from "../../../../assets";
// import BlurFade from "./magicui/blur-fade";
// import StoresBtn from "./StoresBtn";

// const Hero = () => {
//   return (
//     <BlurFade>
//       <section className="gap-20 mb-20 md:flex md:items-center md:mb-40">
//         <div className="space-y-8 md:w-1/2">
//           <h1 className="text-4xl font-semibold md:text-6xl">
//             Get Ready To Go, From Anywhere You Are, To Anywhere You Want
//           </h1>
//           <p>
//             Book rides from your bus stop at exact prices to your destination
//             with a driver of your choice.
//           </p>
//           <StoresBtn />
//         </div>
//         <div className="mt-10 md:mt-0">
//           <img
//             src={hero}
//             width={500}
//             height={500}
//             className="w-full"
//             alt="Hero Image"
//           />
//         </div>
//       </section>
//     </BlurFade>
//   );
// };

// export default Hero;

import React from "react";
import BlurFade from "./magicui/blur-fade";


const Hero = ({ head, paragraph, buttonsComponent, image, className }) => {
  return (
    <BlurFade>
      <section className={`gap-10 mb-20 md:flex md:items-center md:mb-40 ${className && "md:flex-row-reverse"}`}>
        <div className="space-y-8 md:basis-1/2">
          <h1 className="text-4xl font-semibold md:text-6xl">{head}</h1>
          <p className="text-xl">{paragraph}</p>
          {buttonsComponent && <div>{buttonsComponent}</div>}
        </div>
        <div className="mt-10 md:mt-0 md:basis-1/2">
          <img
            src={image.src}
            className="w-full"
            alt={image.alt || "Hero Image"}
          />
        </div>
      </section>
    </BlurFade>
  );
};

export default Hero;

