import React from "react";
import BlurFade from "./magicui/blur-fade";

const Hero = ({
  head,
  paragraph,
  buttonsComponent,
  image,
  className,
  animateCircle,
  classNameHeading = true,
}) => {
  const subHeroHeadingStyle =
    "w-[100%] text-[19.13px] leading-6 md:text-[1.7rem] md:leading-[2.3rem] xmd:text-[2.1rem] xmd:leading-[3rem]";

  const heroHeadingStyle =
    "w-[80%] text-2xl  sm:text-[2.5rem] sm:leading-[3.2rem] xmd:text-[57px] xmd:leading-[72px]";

  return (
    <BlurFade>
      <section
        className={`gap-5 relative mb-14 md:flex md:items-center md:mb-28 lg:mb-40 ${className} xmd:gap-16`}
      >
        <div className="space-y-5 sm:w-[80%] md:space-y-5 md:w-full md:basis-1/2 xmd:space-y-8">
          <h1
            className={`${
              classNameHeading ? heroHeadingStyle : subHeroHeadingStyle
            } font-semibold md:w-full`}
          >
            {head}
          </h1>
          <p className="text-base md:text-lg xmd:text-xl">{paragraph}</p>
          {buttonsComponent && buttonsComponent}
        </div>
        <div className="relative mt-10 md:mt-0 md:basis-1/2">
          <div className="relative w-full pt-[100%]">
            <img
              src={image.src}
              className="absolute inset-0 object-cover w-full h-full rounded-3xl"
              alt={image.alt || "Hero Image"}
            />
            {animateCircle && (
              <div className="absolute inset-0 m-auto w-[80%] h-[80%] animate-spin-slow">
                <div className="absolute w-20 h-20 rounded-full bg-gold-500" />
              </div>
            )}
          </div>
        </div>
      </section>
    </BlurFade>
  );
};

export default Hero;
