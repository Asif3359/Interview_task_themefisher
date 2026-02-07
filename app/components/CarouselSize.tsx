import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CiChat1 } from "react-icons/ci";
import { FaRobot } from "react-icons/fa";
import { PiFileImageThin } from "react-icons/pi";
import { GoUnverified } from "react-icons/go";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function CarouselSize() {
  const agentItems = [
    {
      icon: <CiChat1 />,
      title: "Conversational AI Agents",
      description:
        "AI-powered chatbots and virtual assistants that engage users via text or voice.",
    },
    {
      icon: <FaRobot />,
      title: "Autonomous AI Agents",
      description:
        "Self-operating AI systems that make decisions and take actions independently.",
    },
    {
      icon: <PiFileImageThin />,
      title: "Image Generator AI Agents",
      description:
        "AI models that generate content, including text, images, music, and code.",
    },
    {
      icon: <GoUnverified />,
      title: "Decision-Making AI Agents",
      description:
        "Supercharge your sales with our powerful and intuitive sales platform.",
    },
    {
      icon: <FaRobot />,
      title: "Data Analysis AI Agents",
      description:
        "Analyze large datasets, extract insights, and automate reporting tasks.",
    },
    {
      icon: <CiChat1 />,
      title: "Customer Support AI Agents",
      description:
        "24/7 AI-driven support agents to resolve customer issues efficiently.",
    },
    {
      icon: <PiFileImageThin />,
      title: "Marketing AI Agents",
      description:
        "Automate campaigns, personalize messaging, and optimize conversions.",
    },
    {
      icon: <GoUnverified />,
      title: "Workflow Automation AI Agents",
      description:
        "Streamline internal processes and eliminate repetitive manual tasks.",
    },
  ];

  return (
    <Carousel
      opts={{ align: "start" }}
      className="w-full max-w-full md:max-w-7xl mx-auto px-2 sm:px-4"
    >
      <CarouselContent className="items-stretch -ml-2 sm:-ml-4">
        {agentItems.map((item, index) => (
          <CarouselItem
            key={index}
            className="flex basis-full pl-2 sm:pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            <div className="p-1 sm:p-2 flex w-full">
              <Card className="h-full w-full rounded-xl sm:rounded-2xl">
                <CardContent className="flex flex-col p-4 sm:p-6 h-full">
                  <p className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4">{item.icon}</p>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 sm:line-clamp-none">
                      {item.description}
                    </p>
                  </div>

                  <button className="mt-4 sm:mt-6 text-xs sm:text-sm flex justify-start font-medium text-primary hover:underline">
                    Try it out →
                  </button>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="hidden sm:flex -left-2 sm:-left-4 lg:-left-6" />
      <CarouselNext className="hidden sm:flex -right-2 sm:-right-4 lg:-right-6" />
    </Carousel>
  );
}
