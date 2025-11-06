import ChevronIcon from "@/assets/icons/ChevronIcon";
import SubContainer from "../common/SubContainer";
import { useMemo } from "react";
import type { Column } from "@/types/Table";
import CustomTable from "../common/table/CustomTable";

function TodayClassesSection() {
  const columns = useMemo<Column<any>[]>(
    () => [
      {
        key: "course",
        label: "Course",
        headerClassName:
          "bg-custom-navy-blue rounded-xl text-center text-white py-3",
      },
      {
        key: "module",
        label: "Module",
        headerClassName:
          "bg-custom-navy-blue rounded-xl text-center text-white py-3",
      },
      {
        key: "lecturer",
        label: "Lecturer",
        headerClassName:
          "bg-custom-navy-blue rounded-xl text-center text-white py-3",
      },

      {
        key: "time",
        label: "Time",
        headerClassName:
          "bg-custom-navy-blue rounded-xl text-center text-white py-3",
      },
      {
        key: "rate",
        label: "Rate",
        headerClassName:
          "bg-custom-navy-blue rounded-xl text-center text-white py-3",
      },
    ],
    []
  );

  return (
    <SubContainer>
      <div className="  mb-3  flex  justify-between  items-center">
        <h1 className="  text-2xl  font-bold">Today Classes</h1>
        <div className=" text-gray-300  cursor-pointer  flex  justify-center  items-center  gap-2">
          <span>See more</span>
          <ChevronIcon className=" text-custom-light-blue" />
        </div>
      </div>

      <div>
        <CustomTable columns={columns} body={[]} />
      </div>
    </SubContainer>
  );
}

export default TodayClassesSection;
