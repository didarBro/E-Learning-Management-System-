import { Check } from "lucide-react";
type LearnSectionProps={
    learningOutcomesList:string[];
}

const LearnSection = ({learningOutcomesList}:LearnSectionProps) => {

    console.log("Learning Outcomes List:", learningOutcomesList);
    
 
    return (
        <section className="w-full  ">
            <h2 className="text-3xl font-bold mb-3">What you&apos;ll learn</h2>

            {/* Grid layout like the UI */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-5  w-fit">
                {learningOutcomesList?.map((item,index) => (
                    <div key={index} className="flex items-start gap-3">
                        <Check className="  w-4 h-4 mt-1" />
                        <p className="text-gray-500 text-[16px] min-w-max">{item}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LearnSection;