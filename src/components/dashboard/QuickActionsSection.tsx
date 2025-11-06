import RefreshIcon from "@/assets/icons/RefreshIcon";
import SubContainer from "../common/SubContainer";
import PlusIcon from "@/assets/icons/PlusIcon";

function QuickActionsSection() {
  return (
    <SubContainer className=" flex  flex-col  gap-3">
      <div className="  mb-3  flex  justify-between  items-center">
        <h1 className="  text-2xl  font-bold  flex  justify-center  items-center  gap-3">
          <span>Ouick Actions</span>
          <span className=" w-3  h-3  rounded-full  bg-blue-500  border-3  border-blue-200  animate-bounce"></span>
        </h1>
        <div>
          <RefreshIcon className=" text-gray-300  cursor-pointer  hover:rotate-45  duration-300" />
        </div>
      </div>
      <div className="  grid  grid-cols-4  gap-4">
        <div className=" bg-gray-100  rounded-2xl  p-3  max-w-[150px]  flex  flex-col  gap-4">
          <h1>Add New Template</h1>
          <button className="  w-full  bg-white  rounded-lg  h-8  flex  justify-center  items-center">
            <PlusIcon className=" text-gray-300  mt-2" />
          </button>
        </div>
        <div className=" bg-gray-100  rounded-2xl  p-3  max-w-[150px]  flex  flex-col  gap-4">
          <h1>Add New Batches</h1>
          <button className="  w-full  bg-white  rounded-lg  h-8  flex  justify-center  items-center">
            <PlusIcon className=" text-gray-300  mt-2" />
          </button>
        </div>
        <div className=" bg-gray-100  rounded-2xl  p-3  max-w-[150px]  flex  flex-col  gap-4">
          <h1>Re-module Payment</h1>
          <button className="  w-full  bg-white  rounded-lg  h-8  flex  justify-center  items-center">
            <PlusIcon className=" text-gray-300  mt-2" />
          </button>
        </div>
        <div className="  bg-custom-navy-blue  rounded-2xl  p-3  max-w-[150px]  flex  flex-col  gap-4">
          <h1 className="  text-white">Re-module Payment</h1>
          <p className="  text-3xl  text-custom-light-blue  font-bold">80</p>
        </div>
      </div>
    </SubContainer>
  );
}

export default QuickActionsSection;
