import React from "react";
import BlurFade from "./magicui/blur-fade";

const Hero = ({
  head,
  paragraph,
  buttonsComponent,
  image,
  className,
  animateCircle,
}) => {
  return (
    <BlurFade>
      <section
        className={`gap-10 relative mb-20 transition-all md:flex md:items-center md:mb-40 ${className}`}
        >
        <div className="space-y-8 md:basis-1/2">
          <h1 className="text-5xl font-semibold transition-all md:text-6xl">{head}</h1>
          <p className="text-xl">{paragraph}</p>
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

