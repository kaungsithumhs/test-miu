import { cn } from "@/lib/utils/cn";
import React from "react";

type HighlightCardProps = {
  title: string;
  icon: React.ReactNode;
  activeValue: string | number;
  totalValue: string | number;
  isActive?: boolean;
  className?: string;
  iconClassName?: string;
};

function HighlightCard({
  title,
  icon,
  activeValue,
  totalValue,
  isActive = false,
  className = "",
  iconClassName = "",
}: HighlightCardProps) {
  return (
    <div
      className={cn(
        " max-w-full  rounded-2xl  p-3  cursor-pointer  duration-300  relative  shadow-inner",
        isActive ? " bg-custom-navy-blue" : " bg-gray-100",
        className
      )}
    >
      <div
        style={{
          boxShadow: "0px 5px 10px 0px rgba(0, 0, 0, 0.2)",
        }}
        className={cn(
          " absolute  w-16  h-16  bg-custom-light-blue  rounded-full  text-white  flex  justify-center  items-center  left-1/2  -translate-x-1/2  -top-11",
          iconClassName
        )}
      >
        {icon}
      </div>
      <div className=" p-4  flex  flex-col  justify-between  bg-white  rounded-xl  h-full">
        <h1 className=" text-center  text-xs  font-semibold  mb-2 text-gray-700">
          {title}
        </h1>

        <div className=" text-4xl  text-center  font-extrabold">
          <p className=" text-custom-light-blue">{activeValue}</p>
          <hr className=" border-gray-200" />
          <p className="text-gray-700">{totalValue}</p>
        </div>
      </div>
    </div>
  );
}

export default HighlightCard;
