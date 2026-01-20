
import { CourseData } from "@/types/global";
import CourseDescription from "./CourseDescription";
import CourseRequirements from "./CourseRequirements";
import LearnSection from "./LearnSection";

type OverviewProps={
    overview:CourseData;
}

const Overview = ({overview}:OverviewProps) => {
    console.log("Overview Data:", overview);
    return (
        <div className=" w-full my-10  space-y-10">
            
            <LearnSection  learningOutcomesList={overview?.learningOutcomesList} />
            <CourseDescription description ={overview?.description} />
            <CourseRequirements requirements={overview?.requirements} />
        </div>
    );
};

export default Overview;
