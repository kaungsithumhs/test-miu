import ChevronIcon from "@/assets/icons/ChevronIcon";
import SubContainer from "../common/SubContainer";
import RealTimeReportList from "./RealTimeReportList";

function RealTimeReportSection() {
  return (
    <SubContainer>
      <div className="  mb-3  flex  justify-between  items-center">
        <h1 className="  text-2xl  font-bold">Real-Time Report</h1>
        <div className=" text-gray-300  cursor-pointer  flex  justify-center  items-center  gap-2">
          <span>See more</span>
          <ChevronIcon className=" text-custom-light-blue" />
        </div>
      </div>
      <RealTimeReportList />
    </SubContainer>
  );
}

export default RealTimeReportSection;
