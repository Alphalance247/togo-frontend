import { CheckCircle2 } from "lucide-react";
import React from "react";
import { tourBenefits } from "../../../../assets";

const Benefits = () => {
  return (
    <section className="py-12 md:px-4">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div className="relative flex justify-center gap-4">
          <img
            src={tourBenefits}
            alt="Happy customer"
            className="object-cover w-full h-full"
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-2xl font-medium sm:text-3xl">
            The Benefits We Offer
          </h2>
          <div className="space-y-4">
            {[
              "Better Tour Experience",
              "Cost-Effective & Convenient",
              "Ideal for Digital Nomads",
              "Affordable and Monthly Attraction Via ExploreFest",
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 className="flex-shrink-0 w-6 h-6 text-yellow-500" />
                <span className="text-lg">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
