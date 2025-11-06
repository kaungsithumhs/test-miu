import HeartIcon from "@/assets/icons/HeartIcon";
import MessageIcon from "@/assets/icons/MessageIcon";
import Avatar from "@/components/common/Avatar";
import Tag from "../common/Tag";

function DisussionMessageBar() {
  return (
    <div className="   p-2  py-4  border-b  border-b-gray-300  relative">
      <div className="  mb-4  flex  gap-2">
        <Tag label="HND Business (NEW)" />
        <Tag label="UB-04-2025" />
        <Tag label="Term-3" />
        <Tag label="Digital Marketing" />
      </div>
      <div className=" flex  gap-4  justify-center  items-start">
        <Avatar />
        <div className=" flex-1">
          <h1>
            <span className=" text-custom-navy-blue">Cherry Zin Oo</span>
            <span className=" text-xs  ml-2  text-gray-600">student</span>
          </h1>
          <p>When is the assignment deadline for this Course?</p>
        </div>
        <p className=" text-xs  text-gray-600">Just Now</p>

        <div className=" flex  justify-center  items-center  gap-2  text-gray-300  absolute  right-2  bottom-4">
          <div className="  flex  justify-center  items-center  gap-2">
            <span>
              <HeartIcon />
            </span>
            <span className=" text-xs">22</span>
          </div>
          <div className="  flex  justify-center  items-center  gap-2">
            <span>
              <MessageIcon />
            </span>
            <span className=" text-xs">39</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DisussionMessageBar;
