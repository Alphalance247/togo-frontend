import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Car from "@assets/Motor-car.png";
import Bus from "@assets/Bus 1.png";
import Keke from "@assets/Rickshaw.png";
import Bike from "@assets/MotorXL.png";
import Bicycle from "@assets/bicycle.jpg";
import Train from "@assets/train_mockup.jpg";
import Boat from "@assets/boat_mockup.png";
import { useState } from "react";

export function RidePreference({ clickedRide, setClickedRide, disabled }) {
  const [clickedIndex, setClickedIndex] = useState(null);

  return (
    <Carousel
      opts={{
        align: "start",
      }}
      className={`w-[120%] md:w-full overflow-x-hidden ${disabled ? 'opacity-50' : ''}`}
    >
      <CarouselContent>
        {rideList.map((ride, index) => (
          <CarouselItem
            key={index}
            onClick={() => {
              if (!disabled) {
                setClickedIndex(index);
                setClickedRide(ride.text);
              }
            }}
            className={`p-1 ${
              disabled ? "cursor-not-allowed" : "cursor-pointer"
            } basis-1/3 sm:basis-1/5 md:basis-1/5 ${
              clickedRide &&
              clickedIndex === index &&
              "border-2 border-black rounded-xl"
            }`}
          >
            <div className="p-1 w-full h-full">
              <Card>
                <CardContent className="flex items-center justify-center p-6 h-28">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className=" flex text-center text-stone-900 text-[9.26px] font-bold font-['Poppins'] leading-none">
                      {ride.text}
                    </div>
                    <img className="w-10 h-10" src={ride.image} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

const rideList = [
  {
    image: Car,
    text: "Car",
  },
  {
    image: Bus,
    text: "Bus",
  },
  {
    image: Keke,
    text: "Keke Napep",
  },
  {
    image: Bike,
    text: "Motorcycle",
  },
  {
    image: Bicycle,
    text: "Bicycle",
  },
  {
    image: Train,
    text: "Train",
  },
  {
    image: Boat,
    text: "Boat and Ferries",
  },
];
