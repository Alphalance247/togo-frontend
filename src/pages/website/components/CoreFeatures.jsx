import { CheckCircle2 } from "lucide-react";
import React from "react";
import { VehicleHero } from "../../../../assets";

const CoreFeatures = () => {
  return (
    <section className="py-12 md:px-4">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="space-y-8">
            <h2 className="text-2xl font-medium sm:text-3xl">Our Core Features</h2>
            <div className="space-y-4">
              {[
                "Seamless Travel & Stay Integration",
                "Eco-Friendly Modular Short-Let Apartments",
                "Strategic Locations Near Attractions",
                "Personalized Options for Every Traveler",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="flex-shrink-0 w-6 h-6 text-yellow-500" />
                  <span className="text-lg ">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[400px] overflow-hidden rounded-xl md:h-[500px]">
            <img
              src={VehicleHero}
              alt="Traveler in vehicle"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>
  );
};

export default CoreFeatures;
