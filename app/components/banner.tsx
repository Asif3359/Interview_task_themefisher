import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function BannerComp() {
  const ofers = [
    {
      id: 1,
      name: "No Credit Card",
      href: "no_credit_card",
    },
    {
      id: 2,
      name: "No Credit Card",
      href: "no_credit_card",
    },
    {
      id: 3,
      name: "No Credit Card",
      href: "no_credit_card",
    },
  ];
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 sm:gap-8 p-4 sm:p-6 lg:p-8 w-full max-w-full overflow-hidden">
      <div className="w-full lg:flex-1 lg:min-w-0 order-2 lg:order-1">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold p-2 sm:p-4 leading-tight">
          AI Agents Creation With In Seconds
        </h1>
        <p className="mt-4 sm:mt-6 md:mt-8 font-light p-2 sm:p-4 text-sm sm:text-base">
          Crafting smart solutions in lot’s with moments therefore
          revolutionizing efficiency and innovation.
        </p>
        <div className="flex flex-wrap justify-start items-center gap-2 sm:gap-3 mt-4 sm:mt-6 md:mt-8 p-2 sm:p-4">
          <Button size="default" className="sm:size-lg text-sm sm:text-base">
            {" "}
            <span className="shrink-0">
              <Image
                width={20}
                height={50}
                src={"/giminiicon.png"}
                alt=""
                className="h-5 w-auto"
              />
            </span>
            Build your agent
          </Button>
          <Link className="underline text-sm sm:text-base" href={"/demo"}>
            Request a demo
          </Link>
        </div>

        <div className="flex flex-wrap justify-start items-center gap-3 sm:gap-4 mt-4 sm:mt-6 p-2 sm:p-4">
          {ofers.map((item) => (
            <Link
              className="flex items-center gap-1.5 max-w-full text-xs sm:text-sm"
              key={item.id}
              href={`/${item.href}`}
            >
              <Image
                width={20}
                height={20}
                src={"/Vector.png"}
                alt=""
                className="shrink-0 w-4 h-4 sm:w-5 sm:h-5"
              />
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="w-full lg:flex-1 lg:min-w-0 flex justify-center lg:justify-end items-center order-1 lg:order-2 shrink-0">
        <Image
          width={700}
          height={1000}
          src={"/banner.png"}
          alt=""
          className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-auto object-contain"
        />
      </div>
    </div>
  );
}

export default BannerComp;
