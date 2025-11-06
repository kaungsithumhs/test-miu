import Avatar from "../common/Avatar";

function RealTimeReportBar() {
  return (
    <div className=" p-2  py-4  border-b-gray-300  flex  gap-4  items-center  justify-between  border-b">
      <Avatar />
      <div className="  flex-1">
        <p className="  mb-2">
          <span className="  text-custom-navy-blue">Cherry Zin Oo</span>
          <span> submitted an assignment</span>
        </p>
        <p className="  flex  gap-3  text-xs">
          <span>Student</span>
          <span>Assessment</span>
        </p>
      </div>
      <div className="  h-full  flex-col">
        <span className=" text-xs">9:45</span>
      </div>
    </div>
  );
}

export default RealTimeReportBar;
