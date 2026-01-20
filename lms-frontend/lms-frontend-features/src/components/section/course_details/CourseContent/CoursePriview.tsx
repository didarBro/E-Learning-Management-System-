
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import VideoPreview from "@/components/ui/VideoPreview";
export const CoursePriview: React.FC<{ text: string, slug: string }> = ({ text, slug }) => {
      const videoList = [
        {
            title: "[NEW] Ultimate AWS Certified AI Practitioner AIF-C01",
            duration: "02:15",
            thumbnail: "/courses.png",
            videoUrl: "https://youtu.be/SqcY0GlETPk?si=dcjVfjX_wdrwFnRl",
        },
        {
            title: "What to expect from this course",
            duration: "00:25",
            thumbnail: "/courses.png",
            videoUrl: "/WIN_20251113_11_49_39_Pro.mp4",
        },
        {
            title: "What is Artificial Intelligence (AI)?",
            duration: "10:31",
            thumbnail: "/courses.png",
            videoUrl: "/WIN_20251113_11_49_39_Pro.mp4",
        },
        {
            title: "Creating an AWS Account",
            duration: "03:23",
            thumbnail: "/courses.png",
            videoUrl: "/WIN_20251113_11_49_39_Pro.mp4",
        },
    ];


    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <button className="text-blue-600 underline underline-offset-4  cursor-pointer hover:text-blue-700 font-medium text-sm whitespace-nowrap">{text}</button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]    ">

                    <VideoPreview
                        courseTitle="[NEW] Ultimate AWS Certified AI Practitioner AIF-C01"
                        previewVideo="/course.mp4"
                        videoList={videoList}
                        
                   
                    />

                    

                </DialogContent>
            </form>
        </Dialog>
    )
}





  

