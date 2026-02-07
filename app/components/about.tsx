import React from "react";
import { CarouselSize } from "./CarouselSize";
import { RiLightbulbFlashFill } from "react-icons/ri";

function AboutSection() {
  return (
    <div className="bg-[#121212] min-h-screen flex flex-col justify-center items-center text-white relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-[url('/group.png')] bg-cover bg-bottom h-32 sm:h-40 md:h-48 w-full absolute -top-10 z-[-1] left-0 right-0"></div>

      <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center max-w-3xl xl:max-w-5xl leading-tight">
        Which AI Agent is{" "}
        <span className="text-[#999999] inline-flex items-center gap-2 sm:gap-2.5">
          <span className="inline-flex items-center justify-center rounded-full bg-[#69DD9D] p-1.5 sm:p-2 ring-1 ">
            <RiLightbulbFlashFill className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-gray-700 shrink-0" />
          </span>
          right for you?
        </span>{" "}
        Boost efficiency, automate tasks, and{" "}
        <span className="text-[#999999] inline-flex items-center gap-2 sm:gap-2.5">
          <span className="inline-flex items-center justify-center rounded-full bg-[#FDBC55] p-1.5 sm:p-2 ring-1 ">
            <RiLightbulbFlashFill className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-gray-700 shrink-0" />
          </span>
          Drive innovation
        </span>{" "}
        today!
      </h1>
      <div className="mt-6 sm:mt-8 md:mt-10 w-full max-w-full">
        <CarouselSize />
      </div>
    </div>
  );
}

export default AboutSection;
