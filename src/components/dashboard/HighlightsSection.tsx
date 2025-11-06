import SubContainer from "@/components/common/SubContainer";
import HighlightList from "./HighlightList";
import RefreshIcon from "@/assets/icons/RefreshIcon";

function HighlightsSection() {
  return (
    <SubContainer className=" flex  flex-col  justify-between">
      <div className="  mb-3  flex  justify-between  items-center">
        <h1 className="  text-2xl  font-bold  flex  justify-center  items-center  gap-3">
          <span>Highlights</span>
          <span className=" w-3  h-3  rounded-full  bg-green-500  border-3  border-green-200  animate-bounce"></span>
        </h1>
        <div>
          <RefreshIcon className=" text-gray-300  cursor-pointer  hover:rotate-45  duration-300" />
        </div>
      </div>
      <HighlightList />
    </SubContainer>
  );
}

export default HighlightsSection;
