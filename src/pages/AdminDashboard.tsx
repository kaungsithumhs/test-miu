import Container from "@/components/common/Container";
import DiscussionBoardSection from "@/components/dashboard/DiscussionBoardSection";
import HighlightsSection from "@/components/dashboard/HighlightsSection";
import QuickActionsSection from "@/components/dashboard/QuickActionsSection";
import RealTimeReportSection from "@/components/dashboard/RealTimeReportSection";
import TodayClassesSection from "@/components/dashboard/TodayClassesSection";

function AdminDashboard() {
  return (
    <Container className=" grid  grid-cols-9  grid-rows-12  gap-6">
      <div className=" col-span-5  row-span-5  flex  flex-col  gap-6">
        <HighlightsSection />
        <QuickActionsSection />
      </div>
      <div className=" col-span-4  row-span-7  col-start-6">
        <DiscussionBoardSection />
      </div>
      <div className=" col-span-5  row-span-7  row-start-6">
        <TodayClassesSection />
      </div>
      <div className=" col-span-4  row-span-5  col-start-6  row-start-8">
        <RealTimeReportSection />
      </div>
    </Container>
  );
}

export default AdminDashboard;
