import GraduationPersonIcon from "@/assets/icons/GraduationPersonIcon";
import HighlightCard from "./HighlightCard";
import PersonWithWhiteBoardIcon from "@/assets/icons/PersonWithWhiteBoardIcon";
import CertificateIcon from "@/assets/icons/CertificateIcon";
import CheckStackIcon from "@/assets/icons/CheckStackIcon";

function HighlightList() {
  return (
    <div className="  grid  grid-cols-4  gap-4  pt-10">
      <HighlightCard
        title="Active / Total Student"
        icon={<GraduationPersonIcon />}
        activeValue={100}
        totalValue={300}
        className=" hover:scale-105"
        iconClassName=""
      />
      <HighlightCard
        title="Active / Total Class"
        icon={<PersonWithWhiteBoardIcon />}
        activeValue={20}
        totalValue={50}
        className=" hover:scale-105"
        iconClassName=" bg-custom-charge-yellow"
      />
      <HighlightCard
        title="Active / Total Batch"
        icon={<CertificateIcon />}
        activeValue={"05"}
        totalValue={20}
        className=" hover:scale-105"
        iconClassName=" bg-custom-navy-blue"
      />
      <HighlightCard
        title="New / Total Enquiry"
        icon={<CheckStackIcon />}
        activeValue={12}
        totalValue={700}
        className=" hover:scale-105"
        iconClassName=" bg-white  text-custom-navy-blue"
        isActive
      />
    </div>
  );
}

export default HighlightList;
