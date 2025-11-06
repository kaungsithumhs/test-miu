import SubContainer from "@/components/common/SubContainer";
import ChevronIcon from "@/assets/icons/ChevronIcon";
import DiscussionMessageList from "./DiscussionMessageList";

function DiscussionBoardSection() {
  return (
    <SubContainer className="">
      <div className="  mb-3  flex  justify-between  items-center">
        <h1 className="  text-2xl  font-bold">Discussion Board</h1>
        <div className=" text-gray-300  cursor-pointer  flex  justify-center  items-center  gap-2">
          <span>See more</span>
          <ChevronIcon className=" text-custom-light-blue" />
        </div>
      </div>
      <DiscussionMessageList />
    </SubContainer>
  );
}

export default DiscussionBoardSection;
