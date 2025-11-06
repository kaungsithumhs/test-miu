import exampleImage from "@/assets/images/exampleImage.png";

function Avatar() {
  return (
    <div>
      <img src={exampleImage} alt="" className=" rounded-full  max-w-16" />
    </div>
  );
}

export default Avatar;
