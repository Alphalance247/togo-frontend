import React from "react";
import BlurFade from "./magicui/blur-fade";


const Hero = ({ head, paragraph, buttonsComponent, image, className, animateCircle }) => {
  return (
    <BlurFade>
      <section className={`gap-10 relative  mb-20 md:flex md:items-center md:mb-40 ${className}`}>
        <div className="space-y-8 md:basis-1/2">
          <h1 className="text-4xl font-semibold md:text-6xl">{head}</h1>
          <p className="text-xl">{paragraph}</p>
          {buttonsComponent && <div>{buttonsComponent}</div>}
        </div>
        <div className="mt-10 md:mt-0 md:basis-1/2">
          {animateCircle && <div className="absolute w-20 h-20 rounded-full animate-bounce bg-secondary" />}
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

